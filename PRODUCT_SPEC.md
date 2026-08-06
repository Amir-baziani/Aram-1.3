# ARAM Product Specification — Version 3.1.0

## Product promise

ARAM is a calm Persian daily productivity application. It must help the user understand today without inventing information, demanding an account or transmitting personal behavior.

## Completed scope

### Foundation

- Versioned and validated local data
- Real calendar and statistics
- Reliable timer runtime
- Migration and corruption recovery

### Core experience

- Complete task, habit, reading and university workflows
- Daily, weekly and monthly reviews
- Search, filters and universal Quick Add
- Offline persistence and real-data integration

### Premium stabilization

- Consistent touch, keyboard and feedback behavior
- Accessible Bottom Sheets and navigation state
- Reduced motion and dynamic text safeguards
- Hidden local Developer Mode
- Local error tracking and local analytics
- Performance samples and debug export
- Revision-based render invalidation
- Cross-tab stale-write protection
- Expanded automated and browser QA

## Non-negotiable data rules

1. Installation starts empty.
2. Every statistic is derived from stored records.
3. UI state is not application data.
4. Historical events are independent from current entity lifecycle state.
5. Failed persistence must not replace the last committed in-memory state.
6. A stale tab must not overwrite a newer revision.
7. Diagnostics and analytics are stored separately from user records.
8. No diagnostic or analytics record is transmitted.

## Error tracking contract

The application captures these local categories:

- `javascript`
- `unhandled_promise`
- `storage`
- `rendering`
- `navigation`
- `timer`
- `service_worker`
- `unexpected`

Buffers are capped. Persistence failure creates an in-memory diagnostic record. The architecture is adapter-ready for a future approved service, but version 3.1.0 contains no remote integration.

## Local analytics contract

Tracked locally:

- Screen visits
- Time per screen
- Button interactions
- Navigation flow
- Application session duration
- Task completion
- Habit completion
- Reading sessions
- Focus sessions

Analytics must never affect product calculations. Clearing user data and clearing debug logs remain separate actions.

## Developer Mode contract

Developer Mode is hidden behind five taps on the version control. It must not appear as a normal navigation destination.

Required information:

- Application version
- Database version and revision
- Error and console logs
- Recent events
- FPS and long tasks
- Memory when supported
- LocalStorage key sizes
- Exportable debug report

The panel must remain keyboard operable and must not automatically rerender while a developer is reading it.

## Accessibility contract

- Document language is Persian and default direction is RTL.
- Primary navigation exposes the active destination.
- Segmented controls expose selection state and roving keyboard focus.
- Bottom Sheets are modal dialogs with focus containment and restoration.
- Essential controls target at least 44 CSS pixels.
- Reduced-motion preference disables nonessential movement.
- Text scaling must not overlap fixed controls at narrow widths.
- Decorative SVGs are hidden from assistive technology.
- Error feedback uses assertive announcement; success feedback uses polite announcement.

## Performance contract

- Elapsed timer time is calculated from timestamps, never interval counts.
- Inactive main views are not rebuilt after every mutation.
- Expensive selectors may cache by immutable store revision.
- Diagnostic histories are bounded.
- Production modules have source-size test budgets.
- Large local histories must remain correct under stress tests.

## PWA contract

- No production feature depends on a remote runtime library.
- Every production module is included in the application shell.
- Offline navigation falls back to cached `index.html`.
- Cached static assets may refresh in the background.
- Cache changes require a new cache version and regression tests.

## Explicit exclusions

Version 3.1.0 does not add:

- Login
- Cloud synchronization
- AI
- Notification delivery
- New navigation destinations
- New productivity feature categories
- Remote telemetry

## Release acceptance

A build is eligible for packaging when:

- `npm run validate` passes
- Browser QA passes where Chromium is available
- No known Critical or High-severity issue remains
- Required phase documents are updated
- Archive integrity and checksum are recorded
- Physical-device limitations are disclosed rather than assumed away
