# Mobile Training delivery plan

Proposed scope · 28 December 2026 · [Training in Figma](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=14-26)

**First usable build** — In airplane mode, create a routine from two movements, set different targets, save it, relaunch, run it, correct a logged set and finish. Reopen the summary after another relaunch. This is the first release worth using in the gym. A single-exercise run can hide ordering and rest bugs.

The original 46 screen frames show an exercise picker. A routine is the reusable plan. A workout is one run of that plan. A separate collection of prebuilt workouts would be an additional product decision. This plan covers mobile Training within the [product scope](PRODUCT.md). Meals, scheduling, the full Today destination and companion web have their own milestones.

## Training decisions

- **Saved routines (T05, T08)** — Tap the card or Preview routine to see ordered movements and targets. A secondary pencil opens Edit routine directly. Preview offers Edit routine and a sticky Start workout. The saved confirmation also links to preview. Keep edit and preview as sibling accessibility actions with routine-specific names. Expose preview once to screen readers. Starting requires a deliberate tap in preview.
- **Interruption (T08–11)** — One active session per device. Surface Resume on Routines, restore the exact session snapshot and offer early review. Require confirmation before abandoning logged progress. Opening another preview never replaces the active session.
- **Units (T06, T09, T11)** — Support kg and lb from day one across targets, actuals, corrections, summaries and exports. Save each entered decimal and unit together. Remember display preference locally. Convert for display only, using 1 lb = 0.45359237 kg. Avoid cumulative rounding across switches. Blank load stays unspecified. Support whole sets, positive whole reps or ascending ranges, optional per-side markers and nonnegative rest seconds.
- **Duration (T05, T09–11)** — Hide estimates until the user has relevant history. Keep counts visible. Proposed first calculation uses the median active seconds per completed set from the last five completed sessions for each movement, multiplied by planned sets, plus scheduled rest intervals once each. Record active time separately from pauses and rest, exclude ambiguous interrupted timings and missing samples, and hide the total if any movement lacks usable data. Round only the final total to approximate minutes. Recalculate locally after completion and plan changes. Confirm sampling window after device testing.

### Flexible blocks (T13–14)

A block groups sets to perform together. Model ordered exercise occurrences and their sets within the block. Straight sets exhaust each movement in sequence. Supersets alternate two movements. Circuits rotate through three or more. Keep the original counts when grouping or ungrouping.

Supersets and circuits support unequal set counts. Store each entry’s count independently. Derive rounds from the largest count and total work from the sum. In round N, visit each entry in order if it has an Nth set. A round with one remaining exercise stays in the block. For A × 3 and B × 2, preview and run **A1 B1 → A2 B2 → A3**.

Use between-exercise rest only between consecutive members of the same round. Use round rest once between rounds, including before a solo round. Omit trailing block rest. Preview, duration estimates, playback and resume use the same ordered schedule.


## Brand and component contract

- [Foundations](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=53-81) — Map Night Relay roles to Emotion tokens. Black screen, raised charcoal #171719, selected #242428, primary text #F6F4EF, secondary #B9B7BC. Violet #A579FF actions with #1A0B36 text, cyan #35C8FF metrics, amber #FFB737 rest, mint #42E6A0 completion and #FF5C70 errors. Pair each signal with text or an icon. Barlow Condensed display and Space Grotesk reading/control type need licensed local files and fallback checks.
- Use the 4/8/12/16/20/24 spacing scale, 20 pt logical screen insets, 12 for compact field and media radii, 16 for cards, 20 for featured panels and 22 for round 44-unit controls. Keep icon instances at exactly 16, 24 or 32 logical units. Adjust surrounding padding and hit areas. Avoid fixed screen heights.
- [Shared](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=53-82) — Inventory existing @remain/ui first. Implement regular/large primary and secondary buttons, icon buttons, search, chips, badges and metric cards as used. Cover pressed, focus, disabled, loading, filled, selected and error states where applicable. Keep hover support at the shared boundary.
- [Mobile](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=59-336) — App owns safe areas, platform status bar, back behavior, top navigation, bottom tabs, keyboard avoidance and sticky actions. The list uses Training selected. Hide unavailable destinations until functional. Focused builder and player flows replace tabs with contextual controls.

## Developer queue

All tasks start open. IDs are local tracking keys. Each row describes a separately reviewable change. QA references point to the test plan below. Begin T01 and T02 together, then prove T03–07 on device before extending the player. Start content review immediately.

| ID | Depends on | Deliverable and acceptance | QA |
| --- | --- | --- | --- |
| T01 | Spike | Inventory spike UI, isolate validation entry, implement typed mobile routes, theme, native back and safe-area shell. Cold launch opens a usable empty Routines screen without a theme flash. | Q1, Q8 |
| T02 | Content owner | Create the four-entry catalog and validator below. Bundle offline fixtures. Track review and media rights individually. | Q2 |
| T03 | T02 schema | Add Drizzle tables, migrations, repositories and transactional tests. Retain v1 name-only routines as editable empty plans. Reject newer schemas safely. | Q1, Q7 |
| T04 | T01, T02 | Implement searchable picker, selection and confirmation. Preserve selections across queries. Cover loading, empty results, unavailable and retry. Cancel restores the draft. | Q2 |
| T05 | T01, T03, T04 | Create, name and reopen drafts. Append one or several exercises in selection order. Render counts, history-based duration when available, preview CTA, card navigation and quick edit. | Q1–3 |
| T06 | T05 | Edit sets, rep ranges, kg/lb load, rest and per-exercise notes. Show inline errors, focus first invalid field, retain values on back. | Q3 |
| T07 | T06 | Commit plan and children atomically. Handle dirty exit, keep editing, discard, failed write and retry. Reopening shows exactly one saved version. | Q3, Q7 |
| T08 | T03, T07 | Preview ordered work. Start a frozen session snapshot once. Resolve next set from persisted state. Recover after force-stop and block accidental duplicate starts. | Q4, Q7 |
| T09 | T08 | Render movement media, target, set indicators and actual reps/load controls. Save actuals and optional session notes, unit and eligible active timing locally. Advance once per successful log. | Q4, Q8 |
| T10 | T09 | Implement rest, skip, pause, resume and exercise transitions. Persist deadlines and paused remainder. Restore after background or process loss. | Q4, Q5 |
| T11 | T09, T10 | Review actuals, adjust any logged set, finish atomically and reopen saved summaries from the routine. Support early completion without inventing sets. | Q4, Q5, Q7 |
| T12 | T07 | Replace with target confirmation, reorder with accessible alternatives, remove and undo including the last item. Preserve unrelated entries and their notes. | Q3, Q6 |
| T13 | T12 | Add straight sets, two-member supersets and circuits of at least three. Select existing entries, name groups, edit individual counts and rest, show derived rounds and preview partial rounds, confirm ungroup. | Q6, Q13 |
| T14 | T11, T13 | Extend the domain scheduler and player to mixed blocks. Verify partial rounds, transitions, pause, adjustments and totals for every type before enabling group creation in a distributed build. | Q6, Q7, Q13 |
| T15 | T02, T09 | Add reviewed exercise detail, cues, cautions, accessible still sequence and playback with pause/replay and reduced motion. Compare local formats before adopting a dependency. | Q2, Q8 |
| T16 | T11 | Verify export, recovery, app identities, signed upgrades, privacy and release builds. Repeat after T12–15 for complete Training. | Q7–9 |

**Completion for every change** — Add appropriate domain, repository or interaction tests and attach device evidence for UI changes. Include applicable empty/loading/error states, accessible labels, offline handling and documentation. Use TypeScript, workspace imports and app-local @ aliases. Follow [dependency and security decisions](DECISIONS.md) before adding packages. Proposed local event names include training_picker_opened, routine_saved, workout_started, set_logged, rest_skipped, workout_resumed and workout_saved. No telemetry transport or personal values.

## Exercise library and persistence

1. **Curate four movements first.** Goblet squat, dumbbell Romanian deadlift (alias Dumbbell RDL), reverse lunge and push-up cover the visible picker. Treat bodyweight and loaded lunges as equipment options. Confirm taxonomy with the reviewer because the mockups vary. Use original copy and owned media with documented permission. A Figma thumbnail alone does not establish redistribution rights.
2. **Evaluate expansion separately.** The [Free Exercise DB README](https://github.com/yuhonas/free-exercise-db#license--attribution) identifies its JSON as public domain under the Unlicense and flags separate upstream image rights. Consider a pinned JSON revision for candidate names and aliases only. Record upstream ID, revision, source, license and changes. Exclude upstream images. Reject unverified assets. No runtime API, scraping or subscription.
3. **Publish a versioned local catalog.** Keep reviewed source records and an asset manifest in the repo. Validate unique stable IDs, aliases, movement pattern, muscles, equipment, instructions, modifications, cautions, ordered media keys, attribution, reviewer, date and status in CI. Fail on missing references or unapproved release content. Follow [exercise policy](EXERCISE_LIBRARY.md). Use clearly marked internal fixtures until approval. Ship Metro-resolvable local assets with still fallbacks.
4. **Install and upgrade.** Seed SQLite via a transaction on first launch and on catalog version changes. Upsert by permanent ID, retire removed movements, preserve user plans and prior snapshots. Search normalized names and aliases locally. Retry from the last good bundle on import failure. Show a local recovery message in place of the connection advice on the Figma error screens.
5. **Separate intent and actuals.** Extend the [data model](DATA_MODEL.md) with ordered movement blocks and entries, distinct occurrence IDs for repeated exercises, targets and draft revisions. Store a session snapshot with exercise names, ordered targets, notes, units and grouping. Key actuals by session, entry, round and set. Commit set and cursor together. Idempotent completion creates one activity log. Plan edits and deletions must preserve history. Use bound SQL and versioned migrations. Keep media files outside SQLite.

## Figma coverage by task

- **T05, T08** — [Four-exercise routine preview](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=138-1998). The prototype starts the existing single-exercise example. Implementation must run all four movements.

- **T05** — [Routines](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=42-146)
- **T05–07** — [New routine](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=42-184) · [Edit routine](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=42-200) · [Exercise targets](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=42-216)
- **T08–09** — [Workout preview](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-104) · [Active workout · Set 1](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-120)
- **T09–10** — [Rest after set 1](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-136) · [Active workout · Set 2](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-152) · [Rest after set 2](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-168) · [Active workout · Set 3](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-184)
- **T11** — [Review workout](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-200) · [Workout saved](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-216)
- **T10** — [Workout paused](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-232)
- **T11** — [Adjust logged set 1](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-248)
- **T13** — [Choose block type](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-264) · [Empty superset](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-280) · [Choose block exercises](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-296) · [Mixed routine](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-312)
- **T13–14** — [Block settings](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-328) · [Remove block](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-344) · [Straight-set block](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-360) · [Circuit block](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-376) · [Exercises ungrouped](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-392)
- **T04** — [Exercise library](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-408) · [Exercise selected](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-424) · [No search results](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-440) · [Loading exercise library](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-456) · [Exercise library unavailable](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-472)
- **T05–06** — [First exercise added](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-488) · [First exercise targets](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-504) · [Add more exercises](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-520) · [Edit routine name](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-536)
- **T06** — [Routine validation](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-552) · [Edit exercise note](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-568) · [Exercise note saved](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-584)
- **T12** — [Replace exercise](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-600) · [Replacement applied](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-616) · [Reorder exercises](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-632) · [Exercise order updated](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-648) · [Exercise removed and undo](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-664)
- **T07** — [Discard routine changes](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-680) · [Routine save failed](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-696) · [Routine saved](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-712)
- **T11** — [Adjust logged set 2](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-1668) · [Adjust logged set 3](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-1728)
- **T12** — [First exercise removed](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-2518)

## QA test plan

Use synthetic data on a small and large viewport, iOS simulator and Android emulator, then a physical iPhone and Android phone for beta. Repeat the critical path on installed release builds in airplane mode. Record build, OS, device, catalog/schema version, expected vs actual, redacted evidence and defect ID. Developer owns automated checks. QA owns device runs and retests. Content reviewer signs off guidance.

| Case | Procedure | Pass condition |
| --- | --- | --- |
| Q1 · install and upgrade | Launch clean offline, then upgrade a v1 fixture with a named routine. Run migration twice and open a future-version fixture. | Empty state offers creation. Existing names survive, migrations repeat safely, incompatible database stays intact. |
| Q2 · catalog | Find RDL by alias and case, select two, filter to nonsense, clear, confirm. Simulate corrupt import and absent media. | Selection survives, clear restores results, retry retains draft, still or text fallback is accessible. Unreviewed entries fail the release check. |
| Q3 · builder | Save blank name and zero sets, reversed range, then correct to Goblet squat 3 × 10–12 at 30 lb with 75 s rest plus Push-up 2 × 8 unloaded. Add note, save twice, restart, edit and discard. | Field errors explain fixes. One routine, two entries, five sets, note intact, blank load preserved. Discard restores saved plan. |
| Q4 · run | Start Q3. Log 10, 9 and 11 reps, skip one rest, complete two push-up sets. Edit first, middle and final sets at review. Save twice. Relaunch and edit the plan. | Rest follows eligible sets only. Final set leads to review. Exactly five corrected sets in one saved workout. Targets and historical actuals remain independent. |
| Q5 · interruption | Background 30 s into a 75 s rest for 15 s. Pause with 30 s left, force-stop, reopen later. Test zero rest, expired rest, early finish and back. | Roughly 30 s remain after background. Paused time stays frozen. Expired or skipped rest advances once. Prior sets survive and partial review lists only logged work. |
| Q6 · editing and groups | Replace, reorder, remove last, undo. Create A/B superset for three rounds with 0 s between and 60 s after. Follow with C/D/E circuit. Ungroup a copy. | Reject invalid membership. Sequence AB AB AB then CDE per round. No double rest at boundaries. No lost or duplicated entries. Ungroup restores individual targets. |
| Q7 · fault injection | Interrupt migration, draft save, set log and finish. Inject storage-full errors, retry, rapid taps and concurrent start. Restore an export to a clean test database. | Atomic old or new state, retryable edits, one active session, unique logs and matching restored counts, units and notes. No sensitive console output. |
| Q8 · interaction | Compare list, picker, player, amber rest and review with Figma. Use VoiceOver/TalkBack, large text, reduced motion, keyboard, long names and both back gestures. | Focus returns logically. Labels expose units and control state. Timer avoids per-second announcements. Sticky actions remain reachable. Native icons fit and touch regions meet platform targets. |
| Q9 · package | Install signed artifacts, inspect permissions, backup behavior, assets and traffic. Upgrade with paused and finished sessions, simulate release withdrawal. | Core flow works offline, no unexpected permission or network dependency, data survives upgrade and recovery rehearsal. |
| Q10 · navigation | Tap the card, CTA and pencil separately. Use Back from both preview entry points. Preview another plan while paused. | Both preview targets agree. Pencil opens only edit. Back returns to origin. Starting never overwrites the paused session. |
| Q11 · units | Enter 12.5 kg, log in lb, switch repeatedly, correct and export. Repeat with blank and zero. | Original values and units survive round trips, editing and relaunch. No cumulative drift. |
| Q12 · timing | Start with no history, then three 30 s sets with two 75 s rests. Pause for five minutes. Add an unseen movement. | Initially hidden, then approximately four minutes for the same plan. Pauses excluded. Missing coverage hides the total again. |
| Q13 · unequal sets | Save and reopen A × 3, B × 2 with 0 s between exercises and 60 s between rounds. Force-stop after B2 and resume. Test a circuit with C × 1, D × 3, E × 2. Ungroup a copy. | Preview and playback agree. AB → AB → A totals five sets and 120 s rest. Resume preserves remaining rest and leads to A3 exactly once. CDE → DE → D totals six sets. Ungroup preserves counts. |

Automate validation, order generation and rest math with a fake clock in domain tests. Exercise real SQLite constraints and rollback with fixtures. Test navigation and repeated presses at the screen layer. Include Q10–12 in the personal build gate. Keep the Q3–5 device script manual until an automation runner is selected. Treat data loss, duplicate writes, privacy exposure, inaccessible core actions and broken offline completion as release blockers.

## Deployment and recovery

| Stage | Owner and entry gate | Exit evidence |
| --- | --- | --- |
| Development | Developer uses pinned pnpm, frozen lockfile, Turbo and isolated test data. Run pnpm check, pnpm test, pnpm audit and pnpm --filter @remain/mobile export. | Record test output and triage advisories. Build both native targets from a clean checkout. Export alone does not exercise SQLite upgrades. |
| Personal device | Developer delivers T01–11 and applicable T16 checks via local native builds. Start with synthetic records. Confirm app IDs and data retention before using real training data. | Q1–5, Q7–9 on the target phone. Demonstrate full offline run, recovery and reopened summary. Use reviewed content for real training. |
| Internal beta | Release owner confirms signing access and cost approval before using TestFlight or Play internal testing. Use distinct development and distribution identifiers, secure signing secrets and increment native build numbers. | Retain signed artifacts, commit, lockfile, migration and catalog versions. Test previous signed build to candidate on both platforms. Record physical-device accessibility, privacy, export and restore results. |
| Full Training | Complete T12–15 and repeat T16. QA and content reviewer approve all cases. Release owner reviews disclosure text, dependency exposure and permissions. | Distribute to a small cohort first. Expand after clean real-device runs and review of redacted reports. No public release authorized by this plan. |

**Recovery** — Halt distribution on a blocker. Preserve installed databases. Reproduce with synthetic fixtures. Reissue the last good code with a higher build number only after proving schema compatibility. Otherwise ship a forward migration and retest both interrupted and completed sessions. Restore a previous catalog through a new version that retains IDs. Never require uninstalling to repair data.

**Existing release work** — Recheck the glob advisory, Expo CLI patch, Android Studio PATH issue, backup exclusions and clean native builds in [validation notes](VALIDATION.md). Confirm how the current Remain Spike identifiers and database map to production before moving personal data. Track findings with owner, exposure, mitigation and retest date.
