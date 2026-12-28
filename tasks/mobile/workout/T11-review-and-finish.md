# T11 · Review and finish

**Status** — Open

**Depends on** — T09, T10

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Review actuals, adjust any logged set, finish atomically and reopen saved summaries from the routine. Support early completion without inventing sets.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q4 — Start Q3. Log 10, 9 and 11 reps, skip one rest, complete two push-up sets. Edit first, middle and final sets at review. Save twice. Relaunch and edit the plan. Rest follows eligible sets only. Final set leads to review. Exactly five corrected sets in one saved workout. Targets and historical actuals remain independent.
- [ ] Q5 — Background 30 s into a 75 s rest for 15 s. Pause with 30 s left, force-stop, reopen later. Test zero rest, expired rest, early finish and back. Roughly 30 s remain after background. Paused time stays frozen. Expired or skipped rest advances once. Prior sets survive and partial review lists only logged work.
- [ ] Q7 — Interrupt migration, draft save, set log and finish. Inject storage-full errors, retry, rapid taps and concurrent start. Restore an export to a clean test database. Atomic old or new state, retryable edits, one active session, unique logs and matching restored counts, units and notes. No sensitive console output.
- [ ] Q11 — Enter 12.5 kg, log in lb, switch repeatedly, correct and export. Repeat with blank and zero. Original values and units survive round trips, editing and relaunch. No cumulative drift.
- [ ] Q12 — Start with no history, then three 30 s sets with two 75 s rests. Pause for five minutes. Add an unseen movement. Initially hidden, then approximately four minutes for the same plan. Pauses excluded. Missing coverage hides the total again.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T11. Change Status to Done after acceptance.
