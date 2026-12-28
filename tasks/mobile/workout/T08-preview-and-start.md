# T08 · Preview and start

**Status** — Open

**Depends on** — T03, T07

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Preview ordered work. Start a frozen session snapshot once. Resolve next set from persisted state. Recover after force-stop and block accidental duplicate starts.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q4 — Start Q3. Log 10, 9 and 11 reps, skip one rest, complete two push-up sets. Edit first, middle and final sets at review. Save twice. Relaunch and edit the plan. Rest follows eligible sets only. Final set leads to review. Exactly five corrected sets in one saved workout. Targets and historical actuals remain independent.
- [ ] Q7 — Interrupt migration, draft save, set log and finish. Inject storage-full errors, retry, rapid taps and concurrent start. Restore an export to a clean test database. Atomic old or new state, retryable edits, one active session, unique logs and matching restored counts, units and notes. No sensitive console output.
- [ ] Q10 — Tap the card, CTA and pencil separately. Use Back from both preview entry points. Preview another plan while paused. Both preview targets agree. Pencil opens only edit. Back returns to origin. Starting never overwrites the paused session.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T08. Change Status to Done after acceptance.
