import test from 'node:test';
import assert from 'node:assert/strict';
import { createDefaultTimerRuntime } from '../js/store.js';
import { ReliableTimer } from '../js/timer.js';

function harness({ autoContinue = false, workMinutes = 1, breakMinutes = 1 } = {}) {
  let now = new Date('2026-08-05T10:00:00.000Z').getTime();
  let runtime = createDefaultTimerRuntime();
  const sessions = [];
  let id = 0;
  const timer = new ReliableTimer({
    readRuntime: () => runtime,
    saveRuntime: next => { runtime = structuredClone(next); return { ok: true }; },
    commitCompletion: (completedSessions, next) => {
      for (const session of completedSessions) if (!sessions.some(item => item.id === session.id)) sessions.push(session);
      runtime = structuredClone(next);
      return { ok: true };
    },
    getSettings: () => ({ autoContinue, workPreset: { workMinutes, breakMinutes } }),
    now: () => now,
    setIntervalFn: () => 1,
    clearIntervalFn: () => {},
    idFactory: () => `session-${++id}`
  });
  return {
    timer,
    sessions,
    advance(seconds) { now += seconds * 1000; },
    runtime: () => runtime
  };
}

test('pause and resume preserve remaining wall-clock time', () => {
  const h = harness();
  h.timer.configure({ mode: 'focus', phase: 'focus', durationSeconds: 30 });
  h.timer.start();
  h.advance(10);
  h.timer.pause();
  assert.equal(h.runtime().remainingSeconds, 20);
  h.advance(100);
  assert.equal(h.timer.snapshot().remainingSeconds, 20);
  h.timer.start();
  h.advance(20);
  h.timer.reconcile();
  assert.equal(h.sessions.length, 1);
  assert.equal(h.sessions[0].durationSeconds, 30);
  assert.equal(h.runtime().status, 'idle');
});

test('background delay completes a session once using the stored end time', () => {
  const h = harness();
  h.timer.configure({ mode: 'focus', phase: 'focus', durationSeconds: 60 });
  h.timer.start();
  h.advance(90);
  h.timer.reconcile();
  h.timer.reconcile();
  assert.equal(h.sessions.length, 1);
  assert.equal(h.sessions[0].durationSeconds, 60);
  assert.equal(h.runtime().remainingSeconds, 60);
});

test('work completion transitions to break and auto-starts when enabled', () => {
  const h = harness({ autoContinue: true, workMinutes: 1, breakMinutes: 2 });
  h.timer.configure({ mode: 'workbreak', phase: 'work', durationSeconds: 60 });
  h.timer.start();
  h.advance(60);
  h.timer.reconcile();
  assert.equal(h.sessions.length, 1);
  assert.equal(h.sessions[0].kind, 'work');
  assert.equal(h.runtime().phase, 'break');
  assert.equal(h.runtime().durationSeconds, 120);
  assert.equal(h.runtime().status, 'running');
});

test('reset discards an incomplete session without recording it', () => {
  const h = harness();
  h.timer.configure({ mode: 'focus', phase: 'focus', durationSeconds: 60 });
  h.timer.start();
  h.advance(20);
  h.timer.reset();
  assert.equal(h.sessions.length, 0);
  assert.equal(h.runtime().remainingSeconds, 60);
  assert.equal(h.runtime().status, 'idle');
});


test('long background suspension catches up every completed work and break interval', () => {
  const h = harness({ autoContinue: true, workMinutes: 1, breakMinutes: 1 });
  h.timer.configure({ mode: 'workbreak', phase: 'work', durationSeconds: 60 });
  h.timer.start();
  h.advance(190);
  h.timer.reconcile();
  assert.deepEqual(h.sessions.map(session => session.kind), ['work', 'break', 'work']);
  assert.equal(h.runtime().phase, 'break');
  assert.equal(h.runtime().status, 'running');
  assert.equal(h.timer.snapshot().remainingSeconds, 50);
});
