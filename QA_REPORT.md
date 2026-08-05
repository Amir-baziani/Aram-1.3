# Phase 3 QA Report

## Release gate

No known Critical or High-severity defect remains after the executed regression and destructive test matrix.

## Defects found and resolved

### QA-301 — Long background suspension lost completed timer phases

- Severity: High
- Root cause: Timer reconciliation completed only the current phase and restarted from the foreground time.
- Fix: Reconciliation now advances through every fully elapsed work/break boundary, creates deterministic completion records and caps pathological catch-up loops.
- Retest: Timer unit tests validate multiple elapsed work and break intervals with no duplicate sessions.
- Result: Passed.

### QA-302 — Stale browser tab could overwrite newer data

- Severity: High
- Root cause: Store revisions existed but were not compared before persistence.
- Fix: Each write checks the persisted revision. Newer external data replaces the stale snapshot and the stale write is rejected. Storage events synchronize open tabs.
- Retest: Stale-write rejection and storage-event synchronization tests.
- Result: Passed.

### QA-303 — Storage quota failure lacked complete operational feedback

- Severity: High
- Root cause: A failed LocalStorage write returned failure, but diagnostic persistence could also fail silently.
- Fix: Store state remains on the last committed revision, storage errors include operation context, and diagnostics keeps an in-memory `diagnostics_storage` record when its own write fails.
- Retest: Quota simulation for both application store and diagnostic store.
- Result: Passed.

### QA-304 — Large text could overlap top actions

- Severity: High accessibility
- Root cause: Narrow-screen topbar did not reserve inline space for search and theme controls.
- Fix: The title region now reserves the action width in RTL and permits safe wrapping.
- Retest: Chromium at 390 px viewport and 125% document text size measures non-overlapping bounding boxes.
- Result: Passed.

### QA-305 — Bar chart markup and CSS selector disagreed

- Severity: Medium
- Root cause: Renderers produced direct `<i>` bars while legacy CSS expected `.bar > i`.
- Fix: Direct chart children receive explicit flex, display, height-transition and semantic ring-color styling.
- Retest: Browser rendering and static stylesheet checks.
- Result: Passed.

### QA-306 — Main view displayed a page-sized focus outline after navigation

- Severity: Medium
- Root cause: Programmatic focus on `main` inherited the universal focus-visible outline.
- Fix: The non-interactive main container suppresses its own outline; interactive controls retain visible focus indicators.
- Retest: Light and dark viewport review after repeated navigation.
- Result: Passed.

### QA-307 — Developer panel refresh disrupted inspection

- Severity: Medium
- Root cause: Complete panel markup was replaced automatically every two seconds.
- Fix: Automatic rerender was removed. Developers can request a controlled refresh.
- Retest: Developer Mode tab switching, storage refresh, keyboard close and focus cleanup.
- Result: Passed.

### QA-308 — Diagnostics and Developer Mode were absent from the old cache list

- Severity: Medium
- Root cause: New production modules were added after the previous application-shell definition.
- Fix: Service Worker cache version 5 contains every production module.
- Retest: Static asset existence test and executable install simulation.
- Result: Passed.

### QA-309 — Generated buttons relied on implicit browser type

- Severity: Medium
- Root cause: Dynamic templates frequently omitted `type`, making behavior dependent on surrounding form context.
- Fix: Every generated button now explicitly declares `button` or `submit` semantics.
- Retest: Syntax, command flows and Chromium Quick Add required-field/submission flows.
- Result: Passed.

### QA-310 — Excessive rerendering after mutations

- Severity: Medium performance
- Root cause: Every successful mutation rebuilt all main views and repeatedly rescanned the same data.
- Fix: Views are marked dirty by state revision, only the active view renders immediately, and expensive date/statistics selectors are cached per revision.
- Retest: Regression suite, rapid navigation and large-record workload.
- Result: Passed.

## Destructive scenarios completed

- Rapid navigation
- Repeated theme switching
- Invalid required form submission
- Empty data
- Large text
- Direction switching
- Hundreds of records
- Hundreds of lifecycle mutations
- Repeated archive/delete/restore
- Duplicate normalization
- Invalid dates and times
- Corrupted primary storage
- Storage quota failure
- Stale-tab conflict
- Long timer suspension
- Reduced motion
- Keyboard dialog control
- Developer Mode hidden activation
- Service Worker offline fallback simulation

## Environment limitation

Chromium navigation to localhost was blocked by the execution environment with `ERR_BLOCKED_BY_ADMINISTRATOR`. This is not an ARAM runtime error. Installed-PWA behavior must still be retested on physical iOS and Android devices before public distribution.

## Residual risk

- Exact simultaneous LocalStorage writes from the same base revision cannot be made fully atomic by the Web Storage API.
- LocalStorage remains synchronous and will eventually become the principal scaling constraint.
- Browser-specific memory metrics are optional.
- Physical-device assistive-technology behavior remains to be certified.
