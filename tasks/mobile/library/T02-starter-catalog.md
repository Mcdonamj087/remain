# T02 · Build the first four exercise records

**Status** — Done

[Task index](../../README.md) · [Library policy](../../../docs/EXERCISE_LIBRARY.md) · [Training plan](../../../docs/MOBILE_TRAINING.md)

## What are we building?

Create the list of exercises Remain will use when you build a routine. Store it with the app so a fresh installation can access it without downloading anything. T02 prepares the content. The first visible exercise picker comes in T04.

| Exercise | Other names people might type | Equipment options |
| --- | --- | --- |
| Goblet squat | Dumbbell goblet squat | Dumbbell |
| Dumbbell Romanian deadlift | Dumbbell RDL, RDL | Dumbbells |
| Reverse lunge | Backward lunge | Bodyweight or dumbbells |
| Push-up | Pushup, push up | Bodyweight |

These are proposed starter records based on the [Figma exercise library](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-408). The same exercise can appear in many routines. For example, two routines can use the same goblet squat record while prescribing different weights and numbers of sets.

## What counts as finished?

- [x] Give each exercise a permanent ID so changing its display name keeps saved routines connected to it.
- [x] Record names, alternative spellings, equipment, movement type and muscles worked. Keep personal targets and workout results separate.
- [x] Include a version number and local test records that work offline. Document how a future update keeps existing IDs.
- [x] Track instructions, easier and harder variations, cautions, demonstration files and their sources for each exercise. Clearly mark missing material and pending expert reviews.
- [x] Add automated checks that catch duplicate IDs, missing required fields and references to missing files. Test that the public release check rejects unreviewed guidance and media without verified usage rights.

The developer can start with internal examples. The content owner confirms names and equipment choices. An exercise reviewer checks form and safety guidance before publication. Accepting T02 does not approve exercise instructions or grant image rights.

## Developer evidence

[Four local records](../../../packages/domain/starter.ts) · [Source comparison and expansion steps](../../../docs/EXERCISE_LIBRARY.md#t02-source-evaluation--28-december-2026)

All four are internal drafts. The names and equipment in the table above are ready to review. Proposed muscle groups are quadriceps and glutes for the squat and lunge, hamstrings and glutes for the deadlift, and chest and triceps for the push-up. Every movement still needs reviewed instructions, variations, safety guidance and rights-cleared demonstrations.

The internal check and domain tests passed. The separate release check rejected all four drafts as expected. Both iOS and Android validation bundles built with Expo offline. No new dependencies, network permissions, tracking or production screen changes.

Optional check on your Mac — from the repository folder run `pnpm --filter @remain/domain catalog:check`. Expect four rows marked Pending. If it fails, record the message below. No phone installation is required.

- [x] Link the four records and provide a readable summary for review.
- [x] Record the offline check, automated test results, release-check failures expected for drafts and any unresolved rights or review questions.

## Your review

No iPhone setup is needed for this task. When the status changes to Ready for QA, use the table and developer evidence above.

- [x] Check that the four exercises match the intended starter list.
- [x] Confirm that RDL and Dumbbell RDL refer to the same exercise.
- [x] Confirm that reverse lunges support both bodyweight and dumbbells.
- [x] Check that you can tell which instructions and images still need approval.

## What you will test later

- [T03 · Local storage](../data/T03-local-storage.md) — Install and update the library on a phone while preserving saved data.
- [T04 · Exercise picker](T04-exercise-picker.md) — Search for RDL, select exercises, clear a search and recover from an error.
- [T15 · Movement detail](T15-movement-detail.md) — Read reviewed instructions and use demonstrations or still images.

## QA notes

### Short demonstrations approved for prototype review

Use short, demonstration-only footage without spoken instruction. No Blender or custom animation. The product owner accepted these four selections for the prototype. Store links only. Expert review and technical checks remain separate. YouTube reported embedding allowed for all four at inspection. Runtime and thumbnail checks are complete. Full playback, narration, form review and mobile embedding remain unverified.

| Movement | Video | Duration |
| --- | --- | --- |
| Dumbbell goblet squat | [Red Dot Fitness](https://www.youtube.com/watch?v=JxhPHvR88rw) | 20 s |
| Dumbbell Romanian deadlift | [OPEX Fitness](https://www.youtube.com/watch?v=6USOovx8pYI) | 15 s |
| Bodyweight reverse lunge | [OPEX Fitness](https://www.youtube.com/watch?v=riVwQa0N-SU) | 12 s |
| Push-up | [OPEX Fitness](https://www.youtube.com/watch?v=Ql8PKKsDE70) | 8 s |

The OPEX goblet squat uses a kettlebell. Keep the dumbbell variation distinct. The loaded reverse lunge still needs a separate candidate. Online video cannot satisfy the offline fallback requirement.

- [x] User accepted T02. All five domain tests and the internal catalog check passed on retest. The release check correctly blocked all four draft records.

## PR summary

### feat(domain): add a versioned offline exercise catalog and validation checks

Adds four starter exercises with stable IDs, search aliases, equipment options and muscle groups. Documents source research and four video candidates for prototype review.

**Verification** — All five domain tests and the internal catalog check passed. Both mobile validation bundles included all four records offline. The release check correctly rejected all four drafts. User QA passed.

**Scope** — The catalog is bundled for internal validation. Storage, the exercise picker and video playback are scheduled separately. Exercise guidance and media still require review before publication.
