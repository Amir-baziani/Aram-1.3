# Phase 3 Test Report

## Summary

- Application version: 3.1.1
- Database schema: 3
- Automated Node tests: **66 passed, 0 failed**
- JavaScript syntax checks: **passed for every production module and Service Worker**
- Chromium destructive smoke test: **passed with zero page errors and zero console errors**
- Service Worker executable simulation: **4 passed**
- Large data calculation sample: hundreds of records normalized, searched and reported in approximately 100–135 ms in the executed Node environment

## Commands executed

```bash
npm run validate
python3 qa/browser_qa.py
python3 qa/bugfix_qa.py
```

A localhost installed-PWA run was also attempted through Chromium. The environment returned `ERR_BLOCKED_BY_ADMINISTRATOR` for `http://127.0.0.1`, so installed Service Worker control could not be retested through that route. Service Worker behavior was instead executed through the tests described below.


## Phase 3.1.1 supplemental timer validation

- Custom Work/Break durations remain idle after completion even when Auto Continue is enabled.
- Built-in Work/Break presets retain their existing Auto Continue behavior.
- Runtime normalization preserves the explicit custom-duration source.
- Version 3.1.0 saved work/break durations that differ from the stored preset are inferred as custom.
- Hour, minute and second inputs accept Persian digits and store exact total seconds.
- Browser layout verifies Hour on the left, Minute in the middle and Second on the right.
- `01:02:03` renders as `۰۱:۰۲:۰۳` and persists as 3723 seconds.
- Dedicated Chromium bug-fix QA completed 21/21 checks with zero page and console errors.

## Automated test inventory

### Commands and lifecycle

1. Task commands create, complete, archive, delete and restore without duplicate state.
2. Reading command records history and advances book progress.
3. Commands reject records that cannot represent real activity.
4. Habit history accepts dates only during the habit lifecycle.
5. Archived books cannot become current or receive new sessions.

### Diagnostics and analytics

6. Diagnostics stores errors and local analytics without network dependencies.
7. Diagnostic buffers are capped and debug export includes metadata.
8. Diagnostics retains an in-memory storage error when persistence becomes unavailable.

### Domain calculations

9. Persian calendar conversion round-trips through `Intl`.
10. Task recurrence supports daily, weekly, monthly and custom rules.
11. Task occurrences have independent completion entries and due offsets.
12. Soft deletion preserves task history before deletion.
13. Habit current streak, longest streak and adherence use stored history.
14. Reading goal is derived from persisted sessions.
15. Statistics and calendar are derived only from stored records.

### Static quality and PWA shell

16. Static application shell exposes core accessibility semantics.
17. CSS includes focus-visible, reduced-motion, touch-target and dynamic-text safeguards.
18. Service Worker shell contains every required local module and every listed path exists.
19. Production source has no remote runtime dependency and remains within bundle budgets.
20. Generated application buttons declare explicit button or submit behavior.
21. Every required Phase 3 documentation file exists and is non-empty.

### Random and stress behavior

22. Repeated random lifecycle operations remain normalized and recoverable.
23. Hundreds of tasks, habits, books, reading sessions and focus sessions normalize, search and report without corruption.

### Reviews and search

24. Daily Review combines only actual stored activity.
25. Weekly Review calculates rings and productive days.
26. Monthly Review exposes comparisons, streaks and weak areas from data.
27. Monthly comparison uses the same elapsed portion of the previous month.
28. Global Search finds every supported entity and calendar dates.

### Service Worker behavior

29. Install caches the full application shell and calls `skipWaiting`.
30. Activation removes old cache versions and claims clients.
31. Offline navigation falls back to the cached application shell.
32. Cached assets respond immediately while network refresh is scheduled.

### Storage and migration

33. A new schema-v3 store starts empty with correct defaults.
34. Version-2 migration converts completed tasks into task history.
35. Legacy migration removes known samples and preserves custom records.
36. Normalization validates real dates and valid clock ranges.
37. Normalization preserves reading history after book deletion.
38. Normalization removes habit entries outside the habit lifecycle.
39. Normalization deduplicates daily records using the newest update.
40. Corrupted primary storage recovers the latest valid backup.
41. Legacy storage migrates automatically.
42. Mutator exceptions do not corrupt persisted state.
43. Storage quota failure preserves the last committed state and reports the error.
44. A stale tab cannot overwrite a newer external revision.
45. Storage events synchronize a newer revision into an open store.

### Timer

46. Pause and resume preserve remaining wall-clock time.
47. Background delay completes a session exactly once using the stored end time.
48. Work completion transitions to break and auto-starts when enabled.
49. Reset discards an incomplete session without recording it.
50. Long background suspension catches up every completed work and break interval.

## Chromium destructive QA

The reusable runner loads the real HTML, CSS and ES modules in Chromium using an import map and isolated in-memory LocalStorage.

Executed flows:

- Empty application startup
- Required-field rejection
- Quick Add task creation
- Task completion
- Twelve rapid cycles through all five navigation destinations
- Thirteen theme changes
- Runtime direction change from RTL to LTR and back
- Settings opening
- Hidden Developer Mode activation by five version taps
- LocalStorage inspector refresh
- Escape closing and inert-state cleanup
- Keyboard `/` search shortcut
- Bottom Sheet keyboard traversal
- Reduced-motion media preference
- 125% document text scaling
- Topbar overlap measurement under enlarged text
- Light and dark viewport screenshot generation
- Diagnostic and analytics key persistence

Observed result:

```json
{
  "page_errors": [],
  "console_errors": [],
  "task_count": 1,
  "developer_mode": true,
  "rapid_navigation_cycles": 12,
  "theme_switches": 13,
  "ok": true
}
```

## Performance observations

- JavaScript production source: approximately 232 KB.
- JavaScript plus CSS source: approximately 265 KB before compression.
- Largest module: `app.js`, approximately 110 KB.
- Automated random lifecycle test with 660 mutations completed in about one second in the test environment.
- Hundreds-of-record selector/report workload completed in approximately 100–135 ms.
- Timer DOM refresh is capped at twice per second while elapsed time remains timestamp-based.
- Non-active primary views are not rerendered after every mutation.

## Remaining verification

The following require physical devices or a less restricted browser environment:

- Installed iOS Safari suspension and resume
- Installed Android Chrome suspension and resume
- VoiceOver and TalkBack audits
- Real device vibration and audio behavior
- Store packaging and policy validation
