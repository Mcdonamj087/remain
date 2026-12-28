# T03 · Local storage

**Status** — Open

**Depends on** — T02 schema

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Add Drizzle tables, migrations, repositories and transactional tests. Retain v1 name-only routines as editable empty plans. Reject newer schemas safely.

## Developer evidence

- [ ] Implement scoped behavior and relevant accessibility, offline and error states.
- [ ] Run applicable tests and security checks. Record results and limitations.
- [ ] Prepare local build and task-specific instructions for the tester.

## Manual QA

These are planned integration scenarios. At handoff, split out the steps available in this build and link deferred steps to their owning tasks.

- [ ] Q1 — Launch clean offline, then upgrade a v1 fixture with a named routine. Run migration twice and open a future-version fixture. Empty state offers creation. Existing names survive, migrations repeat safely, incompatible database stays intact.
- [ ] Q7 — Interrupt migration, draft save, set log and finish. Inject storage-full errors, retry, rapid taps and concurrent start. Restore an export to a clean test database. Atomic old or new state, retryable edits, one active session, unique logs and matching restored counts, units and notes. No sensitive console output.

## QA notes

Device, build, observations and retest results go here.

- [ ] User accepted T03. Change Status to Done after acceptance.
