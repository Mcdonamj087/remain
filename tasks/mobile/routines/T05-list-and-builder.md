# T05 · List and builder

**Status** — Open

**Depends on** — T01, T03, T04

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Create, name and reopen drafts. Append one or several exercises in selection order. Render counts, history-based duration when available, preview CTA, card navigation and quick edit.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q1 — Launch clean offline, then upgrade a v1 fixture with a named routine. Run migration twice and open a future-version fixture. Empty state offers creation. Existing names survive, migrations repeat safely, incompatible database stays intact.
- [ ] Q2 — Find RDL by alias and case, select two, filter to nonsense, clear, confirm. Simulate corrupt import and absent media. Selection survives, clear restores results, retry retains draft, still or text fallback is accessible. Unreviewed entries fail the release check.
- [ ] Q3 — Save blank name and zero sets, reversed range, then correct to Goblet squat 3 × 10–12 at 30 lb with 75 s rest plus Push-up 2 × 8 unloaded. Add note, save twice, restart, edit and discard. Field errors explain fixes. One routine, two entries, five sets, note intact, blank load preserved. Discard restores saved plan.
- [ ] Q10 — Tap the card, CTA and pencil separately. Use Back from both preview entry points. Preview another plan while paused. Both preview targets agree. Pencil opens only edit. Back returns to origin. Starting never overwrites the paused session.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T05. Change Status to Done after acceptance.
