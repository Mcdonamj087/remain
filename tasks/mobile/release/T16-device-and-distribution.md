# T16 · Device and distribution

**Status** — Open

**Depends on** — T11

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Verify export, recovery, app identities, signed upgrades, privacy and release builds. Repeat after T12–15 for complete Training.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q7 — Interrupt migration, draft save, set log and finish. Inject storage-full errors, retry, rapid taps and concurrent start. Restore an export to a clean test database. Atomic old or new state, retryable edits, one active session, unique logs and matching restored counts, units and notes. No sensitive console output.
- [ ] Q8 — Compare list, picker, player, amber rest and review with Figma. Use VoiceOver/TalkBack, large text, reduced motion, keyboard, long names and both back gestures. Focus returns logically. Labels expose units and control state. Timer avoids per-second announcements. Sticky actions remain reachable. Native icons fit and touch regions meet platform targets.
- [ ] Q9 — Install signed artifacts, inspect permissions, backup behavior, assets and traffic. Upgrade with paused and finished sessions, simulate release withdrawal. Core flow works offline, no unexpected permission or network dependency, data survives upgrade and recovery rehearsal.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T16. Change Status to Done after acceptance.
