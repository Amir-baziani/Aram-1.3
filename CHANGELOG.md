# Changelog

All notable changes to ARAM are documented here.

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
