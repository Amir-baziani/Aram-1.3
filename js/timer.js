import { createDefaultTimerRuntime, createId } from './store.js';

function clone(value) {
  return structuredClone(value);
}

function iso(ms) {
  return new Date(ms).toISOString();
}

export class ReliableTimer {
  constructor({
    readRuntime,
    saveRuntime,
    commitCompletion,
    getSettings,
    onTick = () => {},
    onComplete = () => {},
    onError = () => {},
    now = Date.now,
    setIntervalFn = setInterval,
    clearIntervalFn = clearInterval,
    idFactory = createId
  }) {
    this.readRuntime = readRuntime;
    this.saveRuntime = saveRuntime;
    this.commitCompletion = commitCompletion;
    this.getSettings = getSettings;
    this.onTick = onTick;
    this.onComplete = onComplete;
    this.onError = onError;
    this.now = now;
    this.setIntervalFn = setIntervalFn;
    this.clearIntervalFn = clearIntervalFn;
    this.idFactory = idFactory;
    this.interval = null;
    this.runtime = clone(readRuntime?.() || createDefaultTimerRuntime());
  }

  snapshot() {
    const runtime = clone(this.runtime);
    if (runtime.status === 'running' && runtime.endsAt) {
      runtime.remainingSeconds = Math.max(0, Math.ceil((new Date(runtime.endsAt).getTime() - this.now()) / 1000));
    }
    return runtime;
  }

  emit() {
    this.onTick(this.snapshot());
  }

  persistRuntime(nextRuntime) {
    const result = this.saveRuntime(clone(nextRuntime));
    if (!result?.ok) {
      this.onError(result?.error || new Error('Timer persistence failed'));
      return false;
    }
    this.runtime = clone(nextRuntime);
    return true;
  }

  schedule() {
    this.clearSchedule();
    if (this.runtime.status !== 'running') return;
    const schedule = this.setIntervalFn;
    this.interval = schedule(() => this.reconcile(), 500);
  }

  clearSchedule() {
    if (this.interval !== null) {
      const cancel = this.clearIntervalFn;
      cancel(this.interval);
    }
    this.interval = null;
  }

  restore() {
    this.runtime = clone(this.readRuntime?.() || createDefaultTimerRuntime());
    this.reconcile();
    if (this.runtime.status === 'running') this.schedule();
    this.emit();
  }

  configure({ mode, phase, durationSeconds }) {
    this.clearSchedule();
    const duration = Math.max(1, Math.round(Number(durationSeconds || 1)));
    const next = {
      mode: mode === 'workbreak' ? 'workbreak' : 'focus',
      phase: mode === 'workbreak' ? (phase === 'break' ? 'break' : 'work') : 'focus',
      status: 'idle',
      durationSeconds: duration,
      remainingSeconds: duration,
      startedAt: null,
      endsAt: null,
      sessionId: null
    };
    if (this.persistRuntime(next)) this.emit();
  }

  start() {
    if (this.runtime.status === 'running') return;
    const current = this.snapshot();
    const remaining = current.remainingSeconds > 0 ? current.remainingSeconds : current.durationSeconds;
    const nowMs = this.now();
    const next = {
      ...current,
      status: 'running',
      remainingSeconds: remaining,
      startedAt: current.startedAt || iso(nowMs),
      endsAt: iso(nowMs + remaining * 1000),
      sessionId: current.sessionId || this.idFactory()
    };
    if (!this.persistRuntime(next)) return;
    this.schedule();
    this.emit();
  }

  pause() {
    if (this.runtime.status !== 'running') return;
    const current = this.snapshot();
    const next = { ...current, status: 'paused', endsAt: null };
    this.clearSchedule();
    if (this.persistRuntime(next)) this.emit();
  }

  reset() {
    this.clearSchedule();
    const next = {
      ...this.runtime,
      status: 'idle',
      remainingSeconds: this.runtime.durationSeconds,
      startedAt: null,
      endsAt: null,
      sessionId: null
    };
    if (this.persistRuntime(next)) this.emit();
  }

  reconcile() {
    if (this.runtime.status !== 'running') {
      this.emit();
      return;
    }
    const current = this.snapshot();
    if (current.remainingSeconds > 0) {
      this.onTick(current);
      return;
    }
    this.finish();
  }

  finish() {
    if (this.runtime.status !== 'running' || !this.runtime.sessionId) return;
    this.clearSchedule();

    const nowMs = this.now();
    const firstEndMs = new Date(this.runtime.endsAt || iso(nowMs)).getTime();
    const completedEndMs = Number.isFinite(firstEndMs) ? firstEndMs : nowMs;
    const settings = this.getSettings();
    const sessions = [];

    const appendSession = ({ id, kind, startedAtMs, endedAtMs, durationSeconds }) => {
      sessions.push({
        id,
        kind,
        startedAt: iso(startedAtMs),
        endedAt: iso(endedAtMs),
        durationSeconds
      });
    };

    appendSession({
      id: this.runtime.sessionId,
      kind: this.runtime.mode === 'focus' ? 'focus' : this.runtime.phase,
      startedAtMs: new Date(this.runtime.startedAt || iso(completedEndMs - this.runtime.durationSeconds * 1000)).getTime(),
      endedAtMs: completedEndMs,
      durationSeconds: this.runtime.durationSeconds
    });

    let next;
    if (this.runtime.mode === 'focus') {
      next = {
        mode: 'focus', phase: 'focus', status: 'idle', durationSeconds: this.runtime.durationSeconds,
        remainingSeconds: this.runtime.durationSeconds, startedAt: null, endsAt: null, sessionId: null
      };
    } else {
      let phase = this.runtime.phase;
      let phaseEndMs = completedEndMs;
      let guard = 0;

      while (settings.autoContinue && guard < 1000) {
        guard += 1;
        const nextPhase = phase === 'work' ? 'break' : 'work';
        const minutes = nextPhase === 'work' ? settings.workPreset.workMinutes : settings.workPreset.breakMinutes;
        const durationSeconds = Math.max(60, Math.round(minutes * 60));
        const nextEndMs = phaseEndMs + durationSeconds * 1000;
        const sessionId = this.idFactory();

        if (nextEndMs <= nowMs) {
          appendSession({ id: sessionId, kind: nextPhase, startedAtMs: phaseEndMs, endedAtMs: nextEndMs, durationSeconds });
          phase = nextPhase;
          phaseEndMs = nextEndMs;
          continue;
        }

        next = {
          mode: 'workbreak', phase: nextPhase, status: 'running', durationSeconds,
          remainingSeconds: Math.max(0, Math.ceil((nextEndMs - nowMs) / 1000)),
          startedAt: iso(phaseEndMs), endsAt: iso(nextEndMs), sessionId
        };
        break;
      }

      if (!settings.autoContinue) {
        const nextPhase = phase === 'work' ? 'break' : 'work';
        const minutes = nextPhase === 'work' ? settings.workPreset.workMinutes : settings.workPreset.breakMinutes;
        const durationSeconds = Math.max(60, Math.round(minutes * 60));
        next = {
          mode: 'workbreak', phase: nextPhase, status: 'idle', durationSeconds,
          remainingSeconds: durationSeconds, startedAt: null, endsAt: null, sessionId: null
        };
      } else if (!next) {
        this.onError(new Error('Timer catch-up limit reached'));
        const nextPhase = phase === 'work' ? 'break' : 'work';
        const minutes = nextPhase === 'work' ? settings.workPreset.workMinutes : settings.workPreset.breakMinutes;
        const durationSeconds = Math.max(60, Math.round(minutes * 60));
        next = {
          mode: 'workbreak', phase: nextPhase, status: 'idle', durationSeconds,
          remainingSeconds: durationSeconds, startedAt: null, endsAt: null, sessionId: null
        };
      }
    }

    const result = this.commitCompletion(clone(sessions), clone(next));
    if (!result?.ok) {
      this.onError(result?.error || new Error('Timer completion persistence failed'));
      this.runtime = { ...this.runtime, remainingSeconds: 0 };
      this.emit();
      return;
    }
    this.runtime = clone(next);
    if (next.status === 'running') this.schedule();
    this.onComplete(clone(sessions), clone(next));
    this.emit();
  }

  destroy() {
    this.clearSchedule();
  }
}
