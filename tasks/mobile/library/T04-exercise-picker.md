# T04 · Exercise picker

**Status** — Open

**Depends on** — T01, T02

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Implement searchable picker, selection and confirmation. Preserve selections across queries. Cover loading, empty results, unavailable and retry. Cancel restores the draft.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q2 — Find RDL by alias and case, select two, filter to nonsense, clear, confirm. Simulate corrupt import and absent media. Selection survives, clear restores results, retry retains draft, still or text fallback is accessible. Unreviewed entries fail the release check.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T04. Change Status to Done after acceptance.
