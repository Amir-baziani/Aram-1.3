# Changelog

All notable changes to ARAM are documented here.

## 3.1.1 — 2026-08-06

### Changed

- Custom-duration input now uses three fixed fields in visual `HH:MM:SS` order: hour on the left, minute in the middle and second on the right.
- Timer displays durations of one hour or more using `HH:MM:SS`.
- Timer runtime now records whether a duration came from a built-in preset or the custom-duration form.

### Fixed

- A custom timer created while the Work or Break segment was active could incorrectly enter the built-in work/break auto-continue cycle after completion.
- Existing saved custom work/break durations from version 3.1.0 are inferred during normalization when they differ from the saved preset.

### Known issues

- System notifications still require permission granted outside ARAM; in-app feedback, enabled sound and supported vibration remain available.

## 3.1.0 — 2026-08-06

### Added

- Regression coverage for all twelve Phase 3.1 bug reports.
- Jalali-first date controls for every existing date field, with Gregorian dates retained as secondary context.
- Visible task edit actions and horizontal swipe-to-edit support.
- Minute-and-second custom timer input.

### Changed

- Focus-ring rendering now follows real elapsed milliseconds through a requestAnimationFrame visual clock.
- Empty statistics rings now show descriptive empty states instead of unsupported zero percentages.
- Numeric fields normalize Persian, Arabic and English digits to canonical ASCII storage values.
- Modal close controls use one optically centered SVG icon.

### Fixed

- Duplicate top-level page titles.
- Focus-ring timing, jumping, pause/resume continuity and reset behavior.
- Silent timer completion on supported devices.
- Unexpected focus-timer restart after custom completion.
- Long-press text selection outside editable controls.

### Removed

- Native Gregorian-first date-picker presentation from application forms.
- Text-based modal close glyph.

### Known issues

- System notifications still depend on browser permission already being granted; ARAM never requests notification permission in Phase 3.1. In-app announcement, toast, sound and supported haptics remain available.

## 3.0.0 — 2026-08-06

### Added

- Hidden Developer Mode, opened only after five taps on the application version.
- Local error log for JavaScript errors, unhandled promises, storage failures, rendering failures, navigation errors, timer errors and unexpected exceptions.
- Local-only analytics for screen visits, time per screen, button interactions, navigation flows, session duration, task completion, habit completion, reading sessions and focus sessions.
- FPS samples, long-task samples, optional Chromium memory information and storage inspection.
- Exportable debug report containing diagnostics, environment metadata and database metadata.
- Keyboard skip link, bottom-sheet focus trap, focus restoration and background inert handling.
- Automated static accessibility, PWA, storage-pressure, concurrency, random-lifecycle and Service Worker tests.
- Reusable Chromium QA runner at `qa/browser_qa.py`.
- Cross-tab storage synchronization for newer revisions.

### Changed

- Application version updated to 3.0.0.
- Rendering now invalidates views by store revision and renders the active view instead of rebuilding every screen after every mutation.
- Calendar activity and statistics selectors are cached by store revision.
- Timer reconciliation now catches up every fully elapsed work/break interval after a long background suspension.
- Timer polling interval changed from 250 ms to 500 ms while retaining timestamp accuracy.
- Bottom Sheets now use dialog semantics, keyboard containment and deterministic focus behavior.
- Service Worker upgraded to cache version 5 and stale-while-revalidate asset handling.
- Motion durations standardized to 180–280 ms and disabled when reduced motion is requested.
- Interactive targets, form controls and empty states received usability and accessibility safeguards without changing the visual identity.
- Dynamic buttons now declare explicit `button` or `submit` behavior.
- Developer Mode was isolated in `js/developer-mode.js` rather than embedded in the main application module.

### Fixed

- Multiple work/break cycles elapsed in the background were previously reduced to one completed phase.
- A stale browser tab could overwrite a newer LocalStorage revision.
- Storage quota failures could fail without preserving a clear diagnostic trail.
- Diagnostic storage failure did not remain visible in the in-memory error log.
- Generated bar charts used markup not covered by the old CSS selector.
- Large text on narrow screens could overlap the top actions.
- Programmatic main-content focus could display a large page-sized outline.
- Developer panel automatic refresh could reset scroll and focus while logs were being inspected.
- The new diagnostic modules were not part of the previous PWA application shell.
- Implicit button types could accidentally submit a surrounding form after future markup changes.

### Removed

- Unused `readingSessionsInRange` and `createId` imports from `app.js`.
- Unused legacy work-preset card CSS.
- Automatic Developer Mode rerendering that interrupted manual inspection.
- Direct component color literals for charts where semantic ring tokens already existed.

### Known issues

- `app.js` remains large and should be separated by view and sheet in a future architecture phase.
- LocalStorage persistence still clones, normalizes and serializes the complete data model synchronously.
- Cross-tab revision checks prevent stale overwrites, but LocalStorage cannot provide a truly atomic compare-and-swap for two writes beginning at the exact same revision.
- `performance.memory` is browser-specific and is unavailable in Safari and Firefox.
- Real installed-PWA verification on iOS and Android hardware remains required before store submission.
- The execution environment blocked localhost navigation in Chromium, so the Phase 3 Service Worker was verified through executable unit simulation and asset validation rather than an installed localhost session.
