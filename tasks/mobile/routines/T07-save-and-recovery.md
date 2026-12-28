# T07 · Save and recovery

**Status** — Open

**Depends on** — T06

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Commit plan and children atomically. Handle dirty exit, keep editing, discard, failed write and retry. Reopening shows exactly one saved version.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q3 — Save blank name and zero sets, reversed range, then correct to Goblet squat 3 × 10–12 at 30 lb with 75 s rest plus Push-up 2 × 8 unloaded. Add note, save twice, restart, edit and discard. Field errors explain fixes. One routine, two entries, five sets, note intact, blank load preserved. Discard restores saved plan.
- [ ] Q7 — Interrupt migration, draft save, set log and finish. Inject storage-full errors, retry, rapid taps and concurrent start. Restore an export to a clean test database. Atomic old or new state, retryable edits, one active session, unique logs and matching restored counts, units and notes. No sensitive console output.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T07. Change Status to Done after acceptance.
