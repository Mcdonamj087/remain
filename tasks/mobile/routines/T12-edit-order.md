# T12 · Edit order

**Status** — Open

**Depends on** — T07

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Replace with target confirmation, reorder with accessible alternatives, remove and undo including the last item. Preserve unrelated entries and their notes.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q3 — Save blank name and zero sets, reversed range, then correct to Goblet squat 3 × 10–12 at 30 lb with 75 s rest plus Push-up 2 × 8 unloaded. Add note, save twice, restart, edit and discard. Field errors explain fixes. One routine, two entries, five sets, note intact, blank load preserved. Discard restores saved plan.
- [ ] Q6 — Replace, reorder, remove last, undo. Create A/B superset for three rounds with 0 s between and 60 s after. Follow with C/D/E circuit. Ungroup a copy. Reject invalid membership. Sequence AB AB AB then CDE per round. No double rest at boundaries. No lost or duplicated entries. Ungroup restores individual targets.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T12. Change Status to Done after acceptance.
