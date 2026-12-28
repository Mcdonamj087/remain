# Evaluations

## Product checks

### Non-judgmental continuity

Give participants a routine, then simulate a two-week gap. Ask them to resume. **Pass:** they can find a next action and describe the experience as permissive/supportive; no screen suggests they must restart or compensate.

### Routine flexibility

Ask a participant to create, adapt, postpone, and complete a routine block. **Pass:** 5/5 target participants complete each task without facilitator rescue; terminology is understood.

### Movement logging

Ask a participant to perform a sample exercise log with sets/reps and use the animation. **Pass:** they can record it accurately; reduced-motion/still fallback is discoverable; no unsafe interpretation is observed in review.

### Meal plan vs. reality

Ask a participant to plan lunch and later log a different lunch. **Pass:** they understand the plan was not “failed” and can log reality in under a minute.

## Engineering checks

- Offline create/edit/log/relaunch test passes on target mobile devices.
- Migration test upgrades seeded older data without loss.
- Accessibility: screen-reader labels, focus order, 44px targets, contrast, reduced motion.
- Shared domain package has deterministic unit tests; key flows have device/web smoke tests.
- External asset inventory shows license/source/status for 100% of shipped assets.

## Release gates

Do not call a beta ready until product checks meet their pass criteria, every exercise/media item has appropriate review status, and no unresolved critical privacy/accessibility issue remains.
