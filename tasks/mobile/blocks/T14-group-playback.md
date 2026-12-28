# T14 · Group playback

**Status** — Open

**Depends on** — T11, T13

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Extend the domain scheduler and player to mixed blocks. Verify partial rounds, transitions, pause, adjustments and totals for every type before enabling group creation in a distributed build.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q6 — Replace, reorder, remove last, undo. Create A/B superset for three rounds with 0 s between and 60 s after. Follow with C/D/E circuit. Ungroup a copy. Reject invalid membership. Sequence AB AB AB then CDE per round. No double rest at boundaries. No lost or duplicated entries. Ungroup restores individual targets.
- [ ] Q7 — Interrupt migration, draft save, set log and finish. Inject storage-full errors, retry, rapid taps and concurrent start. Restore an export to a clean test database. Atomic old or new state, retryable edits, one active session, unique logs and matching restored counts, units and notes. No sensitive console output.
- [ ] Q13 — Save and reopen A × 3, B × 2 with 0 s between exercises and 60 s between rounds. Force-stop after B2 and resume. Test a circuit with C × 1, D × 3, E × 2. Ungroup a copy. Preview and playback agree. AB → AB → A totals five sets and 120 s rest. Resume preserves remaining rest and leads to A3 exactly once. CDE → DE → D totals six sets. Ungroup preserves counts.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T14. Change Status to Done after acceptance.
