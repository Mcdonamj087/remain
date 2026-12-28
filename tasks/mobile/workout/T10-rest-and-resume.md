# T10 · Rest and resume

**Status** — Open

**Depends on** — T09

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Implement rest, skip, pause, resume and exercise transitions. Persist deadlines and paused remainder. Restore after background or process loss.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q4 — Start Q3. Log 10, 9 and 11 reps, skip one rest, complete two push-up sets. Edit first, middle and final sets at review. Save twice. Relaunch and edit the plan. Rest follows eligible sets only. Final set leads to review. Exactly five corrected sets in one saved workout. Targets and historical actuals remain independent.
- [ ] Q5 — Background 30 s into a 75 s rest for 15 s. Pause with 30 s left, force-stop, reopen later. Test zero rest, expired rest, early finish and back. Roughly 30 s remain after background. Paused time stays frozen. Expired or skipped rest advances once. Prior sets survive and partial review lists only logged work.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T10. Change Status to Done after acceptance.
