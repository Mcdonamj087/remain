# Exercise library

## Starter-library policy

Start intentionally small: common bodyweight, dumbbell, and mobility movements. Each exercise needs a stable ID, plain-language name, equipment, stepwise cues, scalable variation, caution, and media reference.

## Content structure

```text
Exercise
  name / aliases / category / equipment
  primary movement pattern
  setup + 3–6 execution cues
  regressions / progressions
  cautions + stop-if guidance
  optional demonstration link and offline still sequence
  source, license, reviewer, review date, status
```

## Demonstration policy

Use the [four selected YouTube clips](../tasks/mobile/library/T02-starter-catalog.md#short-demonstrations-approved-for-prototype-review) as prototype references. Prefer 8–20 seconds of movement without narration. Exclude Blender and custom animations. Match equipment exactly.

For T15, load the online player only on request, start muted and provide pause and replay. Verify embedding, audio and form before release. Do not download or bundle YouTube footage. Keep reviewed instructions and rights-cleared stills available offline and when a clip becomes unavailable. Record sources and permissions before importing external assets.

## Quality gates

No library item ships with unverified asset rights or unreviewed safety/form content. Until expert review, label content as general educational guidance and keep claims conservative.

The spike's elbow-bend schematic is original project code. It illustrates a change of pose, has no third-party asset, and is marked for review. The native starter icons and splash images came from Expo's prebuild template and are development placeholders. Replace them with project artwork or verify their redistribution terms before release.

## T02 source evaluation · 28 December 2026

**Recommendation pending owner review** — Keep the four original Remain draft records. For the next expansion, compare candidates against wger first. Each record in the starter set comes from the Training brief and project-authored classifications. No third-party data, images, exercise descriptions or runtime service have been adopted.

| Candidate | What the sample showed | Cost and maintenance implications |
| --- | --- | --- |
| [Free Exercise DB, pinned snapshot](https://github.com/yuhonas/free-exercise-db/tree/a304abf2afcf2d2e89db658431f2a1ae52b5ebf1) | 897 records. Pushups and Dumbbell Rear Lunge are useful candidates. Goblet Squat specifies kettlebells and Romanian Deadlift specifies a barbell. A stiff-legged deadlift needs separate review. | Free JSON under the Unlicense. The maintainer flags separate image rights. The sampled revision dates to 20 December 2026. Easy to pin and inspect. |
| [wrkout/exercises.json snapshot](https://github.com/wrkout/exercises.json/tree/5994bea047eee4d39a2c0872be3dd8fdd258ba31) | Upstream of Free Exercise DB. Similar exercise names and many individual files. Little independent coverage benefit for these four. | Unlicense. Sampled revision dated 16 February 2025. Extra normalization and image provenance work. |
| [wger exercise information](https://wger.de/api/v2/exerciseinfo/) | 990 records at inspection. All four names have relevant matches with English descriptions, equipment, muscles and image metadata. Reverse lunges cover bodyweight only. | Public API readable without a key in this check. Record-by-record attribution and version tracking are required. Treat it as a changeable source and review offline snapshots. |

### Candidate mapping for future review

| Remain movement | wger record | Review before use |
| --- | --- | --- |
| Goblet squat | [203](https://wger.de/api/v2/exerciseinfo/203/) | Dumbbell match |
| Dumbbell Romanian deadlift | [1652](https://wger.de/api/v2/exerciseinfo/1652/) | Keep RDL aliases. Exclude the barbell variant. |
| Reverse lunge | [999](https://wger.de/api/v2/exerciseinfo/999/) | Review loaded option separately |
| Push-up | [1551](https://wger.de/api/v2/exerciseinfo/1551/) | Check standard bodyweight variation |

Each sampled wger record, English translation and associated image listed [license 2](https://wger.de/api/v2/license/2/). If adopting material, retain the authors, original URLs, license link and change history, verify each asset's provenance and track adaptations under compatible terms. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

### Adding or updating a movement

1. Capture the source revision or dated snapshot, source ID, author and license for each candidate. Review equipment and variations manually. Treat external data as untrusted. Do not execute upstream scripts or render upstream HTML.
2. Match to an existing Remain ID or assign a new UUID. Edit [starter records](../packages/domain/starter.ts) and increment the catalog version for published changes. Keep IDs stable through renames. Retire a removed ID and retain saved workout snapshots in T03.
3. Keep original guidance and demonstrations pending until available. Add verified local media keys in display order and record rights for each. Register real bundled assets in both checks when the first media is added. The current allowed key list is empty.
4. Run `pnpm --filter @remain/domain catalog:check` and `pnpm --filter @remain/domain test`. Review the printed list and candidate changes. Run `pnpm --filter @remain/domain catalog:check --release` before distribution. Resolve every failure and require expert sign-off. This is a manual gate until release automation in T16.
5. The internal mobile validation entry bundles the drafts for offline checks. T03 owns installation into local storage. T04 owns display and search. T15 owns the reviewed detail experience.
