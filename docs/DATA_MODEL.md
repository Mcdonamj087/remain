# Data model

## Principles

Use immutable-ish completion/log records plus editable plans. A planned action and what occurred are related, not required to match. IDs are UUIDs; timestamps are UTC; local device is the source of truth in MVP.

## Entities

| Entity | Key fields | Notes |
| --- | --- | --- |
| `routine` | id, name, intent, archivedAt | Reusable container |
| `routine_block` | id, routineId, kind, title, order, scheduleRule, payload | `movement`, `meal`, `recovery`, `custom` |
| `planned_occurrence` | id, blockId, plannedFor, status | Status: available/completed/adapted/skipped/postponed; no “failed” |
| `activity_log` | id, occurrenceId?, kind, occurredAt, note | Actual action, may be unplanned |
| `exercise` | id, name, equipment, instructions, cautions, mediaRef, reviewStatus | Curated content |
| `workout_entry` | id, activityLogId, exerciseId, order | Session exercise record |
| `set_entry` | id, workoutEntryId, setNumber, reps?, load?, durationSec?, rpe?, completed | Supports varied training |
| `meal_plan` | id, plannedFor, title, notes | Light planning |
| `meal_log` | id, mealPlanId?, occurredAt, title, notes, portions? | Can diverge from plan |
| `asset_attribution` | id, assetRef, source, license, verifiedAt? | Required for external assets |

## Invariants

- Deleting a plan must not delete completed logs.
- `skipped` and `postponed` do not create negative scores or cascades.
- A meal log can exist without a plan; an activity log can exist without an occurrence.
- Exercise content cannot be marked `verified` without source/reviewer metadata.

## Future sync fields (do not overbuild now)

Add `createdAt`, `updatedAt`, `deletedAt`, and a device-local revision. Decide conflict behavior only when sync is funded and scoped.

## Spike storage — 2026-12-13

The experimental local-only database currently has a single `routines` table with text `id` and `name`; SQLite `user_version` marks migration 1. This is a disposable feasibility schema, not the production model above. It does not yet implement UUIDs, timestamps, editing UI, export, or migration of an older seeded schema. Mobile saves locally; web has separate display-only state and no access to mobile data. There is no sync or network storage.

The spike migration now rejects databases with a `user_version` newer than it understands and fails rather than continuing if the version cannot be read. Migration tests cover an unversioned pre-existing table, repeat execution, failure rollback, and newer-version rejection using Node SQLite. They do not yet test upgrading a real earlier version on a native device.

Android emulator validation used a separate test database: a seeded unversioned table survived the version-1 migration, and a saved record survived a process restart while the Release APK had no Internet permission. Android automatic backup is disabled for the spike; this does not provide export, recovery, or a complete privacy posture.

## Training catalog v1 (T02)

The [catalog contract](../packages/domain/catalog.ts) distinguishes a permanent movement UUID from its editable name and search aliases. Equipment options are alternatives. A catalog revision covers the entire starter set. Empty media keys, null guidance and null review indicate internal drafts. Review applies to the exact content revision and must be cleared when guidance changes. Record provenance separately for each media key. Personal targets, units and completed sets belong to routine entries and session logs. T02 introduces no database migration.

## Training storage v2 (T03)

SQLite user_version 2 keeps the original routines table and all IDs and names. Each legacy row represents a plan with zero exercises until builder work adds entries. No user records are seeded.

The exercises table stores a permanent text ID, a JSON copy of the validated exercise, its zero-based position and an active flag. Only active records appear in the library. Direct ID lookup includes retired exercises. The single catalog_revision row records the installed bundle version independently of the database schema. Bump that revision for content changes.

Schema creation, catalog validation, upserts, retirement and version changes share one transaction. A repeat launch with the same revision skips catalog writes. Newer versions are refused before content changes. Rollback preserves prior rows but is not an export or backup. Future session snapshots must store historical content independently of mutable exercise details.

## QA sample isolation

QA tools open t03-sample.db for fixture writes and store only the selected mode in Expo SQLite key-value storage under training.qa.sample. Normal data remains in remain-spike.db. Loading fills missing IDs. Reset and clear replace or remove sample routines only. Legacy simulation recreates version 1 in the sample file and runs normal migrations. Review the fixture schema guard when adding tables or changing the database version.

## Exercise selection (T04)

Search, pending selections and confirmed preview entries are in-memory UI state. The picker reads active catalog rows in bundle order. Confirm appends in tap order, including exercises added in a previous visit. Cancel drops only pending picks. Starting another New routine or restarting the app gives an empty preview. No draft or session rows are written. Preview keys are temporary and must never serve as persistent exercise IDs.
