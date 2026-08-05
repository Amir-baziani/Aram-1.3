# ARAM Roadmap

## Long-term vision

ARAM should remain a calm, Persian-first, offline-first personal productivity application. Product growth must preserve trust, minimalism, real-data reporting and user ownership of data.

## Completed phases

### Phase 1 — Foundation

- Versioned local data model
- Real calendar and statistics
- Reliable timestamp-based timer
- Persistent habits, reading and university records
- Storage validation, recovery and migration

### Phase 2 — Core experience

- Complete task lifecycle and recurrence
- Complete habit, reading and university tracking
- Daily, weekly and monthly reviews
- Global search and domain filters
- Universal Quick Add

### Phase 3 — Premium experience and stabilization

- UX consistency and interaction feedback
- Accessibility foundation
- Reduced-motion and dynamic-type safeguards
- Hidden Developer Mode
- Local error tracking and local analytics
- Rendering and selector performance improvements
- Cross-tab conflict protection
- Expanded stress, random, browser and Service Worker QA
- Complete development and QA documentation

## Current status

Version 3.0.0 is the completed Phase 3 build. No Critical or High-severity defect is known from the executed test matrix.

## Next phase — Distribution readiness

Recommended scope:

- Real iOS Safari and Android Chrome installed-PWA test matrix
- App packaging strategy and store policy review
- Validated data import and restore
- IndexedDB persistence migration plan
- Automated browser QA in CI
- Privacy policy, support workflow and release signing
- Accessibility audit with VoiceOver and TalkBack on physical devices

## Future phases

### Optional synchronization phase

- User-controlled encrypted synchronization
- Conflict resolution based on stable IDs and revisions
- Offline-first queueing
- No forced account requirement for local use

### Reminder delivery phase

- Permission-aware reminders
- Habit and deadline notifications
- Timer completion through supported background channels
- Clear opt-in and privacy controls

### Long-term quality work

- Incremental persistence in IndexedDB
- View/sheet module extraction from `app.js`
- Import/export version compatibility guarantees
- Localization architecture if another language is deliberately added
- Store analytics only with explicit consent; local analytics remains the default

## Guardrail

Future phases must not add features merely because they are common in competing products. A feature belongs in ARAM only when it solves a verified user problem without weakening calmness, privacy or reliability.
