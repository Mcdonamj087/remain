# T09 · Log sets

**Status** — Open

**Depends on** — T08

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Render movement media, target, set indicators and actual reps/load controls. Save actuals and optional session notes, unit and eligible active timing locally. Advance once per successful log.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q4 — Start Q3. Log 10, 9 and 11 reps, skip one rest, complete two push-up sets. Edit first, middle and final sets at review. Save twice. Relaunch and edit the plan. Rest follows eligible sets only. Final set leads to review. Exactly five corrected sets in one saved workout. Targets and historical actuals remain independent.
- [ ] Q8 — Compare list, picker, player, amber rest and review with Figma. Use VoiceOver/TalkBack, large text, reduced motion, keyboard, long names and both back gestures. Focus returns logically. Labels expose units and control state. Timer avoids per-second announcements. Sticky actions remain reachable. Native icons fit and touch regions meet platform targets.
- [ ] Q11 — Enter 12.5 kg, log in lb, switch repeatedly, correct and export. Repeat with blank and zero. Original values and units survive round trips, editing and relaunch. No cumulative drift.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T09. Change Status to Done after acceptance.
