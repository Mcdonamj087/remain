# T06 · Targets and notes

**Status** — Open

**Depends on** — T05

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Edit sets, rep ranges, kg/lb load, rest and per-exercise notes. Show inline errors, focus first invalid field, retain values on back.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q3 — Save blank name and zero sets, reversed range, then correct to Goblet squat 3 × 10–12 at 30 lb with 75 s rest plus Push-up 2 × 8 unloaded. Add note, save twice, restart, edit and discard. Field errors explain fixes. One routine, two entries, five sets, note intact, blank load preserved. Discard restores saved plan.
- [ ] Q11 — Enter 12.5 kg, log in lb, switch repeatedly, correct and export. Repeat with blank and zero. Original values and units survive round trips, editing and relaunch. No cumulative drift.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T06. Change Status to Done after acceptance.
