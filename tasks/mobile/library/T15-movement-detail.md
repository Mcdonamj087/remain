# T15 · Movement detail

**Status** — Open

**Depends on** — T02, T09

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Add reviewed exercise detail, cues, cautions, accessible still sequence and playback with pause/replay and reduced motion. Compare local formats before adopting a dependency.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q2 — Find RDL by alias and case, select two, filter to nonsense, clear, confirm. Simulate corrupt import and absent media. Selection survives, clear restores results, retry retains draft, still or text fallback is accessible. Unreviewed entries fail the release check.
- [ ] Q8 — Compare list, picker, player, amber rest and review with Figma. Use VoiceOver/TalkBack, large text, reduced motion, keyboard, long names and both back gestures. Focus returns logically. Labels expose units and control state. Timer avoids per-second announcements. Sticky actions remain reachable. Native icons fit and touch regions meet platform targets.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T15. Change Status to Done after acceptance.
