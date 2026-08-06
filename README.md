# آرام — Persian Planner PWA

ARAM is a Persian, RTL, installable, offline-first daily productivity PWA. Version 3.1.0 is the Phase 3.1 stabilization release. It preserves the Phase 3 experience while correcting the reported timer, Jalali-date, statistics, task-editing, numeric-input and modal interaction defects. The Phase 1 data foundation and Phase 2 core feature set remain intact.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. Direct `file://` execution is not supported because the project uses ES modules and a Service Worker.

## Validate

```bash
npm run validate
```

This performs JavaScript syntax validation and 50 automated tests without external npm dependencies.

Optional Chromium QA:

```bash
python3 qa/browser_qa.py
```

The browser runner requires Python Playwright and a Chromium executable at `/usr/bin/chromium`.

## Architecture

- `app.js` — application bootstrap, UI orchestration, primary view rendering and sheet integration
- `js/commands.js` — validated domain mutations and lifecycle rules
- `js/domain.js` — dates, recurrence, task occurrences, habits, statistics and calendar selectors
- `js/reports.js` — reviews, search and filters
- `js/store.js` — schema 3, normalization, migration, checksum, backup, quota handling and cross-tab revision protection
- `js/timer.js` — timestamp-based timer with pause/resume, reload recovery and multi-phase background catch-up
- `js/diagnostics.js` — bounded local errors, console logs, analytics and performance samples
- `js/developer-mode.js` — hidden developer interface and debug report export
- `sw.js` — cache-v5 application shell and offline fallback
- `tests/` — unit, stress, random, accessibility, storage and Service Worker tests
- `qa/browser_qa.py` — destructive Chromium smoke and interaction test

## Persistent data

User data remains in `aram-planner-store-v3` with a validated backup. Diagnostics and local analytics use separate bounded keys:

- `aram-diagnostics-v1`
- `aram-analytics-v1`

No telemetry is transmitted. Debug reports are created only after a developer explicitly exports one.

## Hidden Developer Mode

Open Settings and tap the version number five times within three seconds.

Developer Mode provides:

- Error Log
- Console Log
- Recent User Events
- Performance Monitor and FPS
- Browser memory information when supported
- LocalStorage Inspector
- Application and database versions
- Debug report export

## Phase 3 experience safeguards

- Dialog focus trap and focus restoration
- Background inert state while a sheet is open
- Keyboard search shortcut `/`
- Escape-to-close behavior
- Skip link
- Explicit ARIA state for navigation and segmented controls
- 44-pixel touch-target safeguards
- Reduced-motion support
- Dynamic text containment
- Polite and assertive feedback states
- Revision-based lazy view rendering
- Calendar/statistics selector caching
- Cross-tab stale-write rejection

## Offline behavior

The Service Worker caches the full local application shell, including diagnostics and Developer Mode modules. Navigation uses a network-first application-shell fallback; static assets use stale-while-revalidate.

## Documentation

- `CHANGELOG.md`
- `ROADMAP.md`
- `PROJECT_RULES.md`
- `TEST_REPORT.md`
- `QA_REPORT.md`
- `DEVELOPMENT_REPORT.md`
- `PRODUCT_SPEC.md`

## Known architectural limits

- LocalStorage remains synchronous and serializes the full state per mutation.
- `app.js` remains larger than the desired long-term module boundary.
- Physical installed-PWA, VoiceOver and TalkBack certification must be completed before public store submission.
