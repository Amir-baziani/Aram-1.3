# ARAM Project Rules

## Product integrity

1. No fake data.
2. No placeholder values presented as user information.
3. No dead buttons or simulated actions.
4. No feature outside the currently approved phase.
5. Every displayed statistic must be reproducible from stored records.
6. Empty data must produce an honest empty or zero state.

## Architecture

1. Persistent application data, runtime state and UI state must remain separate.
2. Business mutations must pass through domain commands.
3. Derived values must not be duplicated in storage.
4. Shared calculations must have one implementation.
5. Maintainability is preferred over clever code.
6. New modules must have one clear responsibility.
7. Storage schema changes require an explicit migration and regression test.
8. Deletion must not silently destroy valid history.

## Interface

1. Preserve the established visual identity unless a redesign phase explicitly authorizes change.
2. Colors must come from semantic CSS tokens; component code must not introduce arbitrary color literals.
3. User-facing strings must not be scattered when a shared label or formatter already exists.
4. Touch targets should be at least 44 × 44 CSS pixels where practical.
5. Every dialog must manage focus and restore it when closed.
6. Keyboard, RTL, reduced motion and dynamic text are first-class requirements.
7. Animation must never take priority over responsiveness or accessibility.

## Quality

1. Every feature requires tests.
2. Every fixed bug requires a regression test when technically possible.
3. Never assume a flow works; execute it.
4. Critical and High-severity defects block release.
5. Offline behavior is part of correctness, not an enhancement.
6. Performance is evaluated before adding animation.
7. Large-dataset behavior must be tested before release.
8. Corrupted and quota-limited storage must fail safely.
9. A test limitation must be documented rather than hidden.

## Privacy and telemetry

1. User data and analytics remain on-device by default.
2. No telemetry may be transmitted without a separate approved phase and explicit consent.
3. Debug exports are user-initiated.
4. Diagnostic buffers must be bounded.
5. Logs must avoid secrets and unnecessary personal content.

## PWA and offline rules

1. Core functionality must not depend on a remote runtime library.
2. Every production module must be included in the application shell or have an intentional runtime strategy.
3. Service Worker updates require cache-version review and tests.
4. The application must remain usable after network loss once installed successfully.

## Release discipline

1. Run `npm run validate` before packaging.
2. Run browser QA before packaging when Chromium is available.
3. Update CHANGELOG, test report, QA report and development report for every major phase.
4. Package only reviewed source files; exclude temporary logs and generated test state.
5. Record the archive checksum in the final delivery.
