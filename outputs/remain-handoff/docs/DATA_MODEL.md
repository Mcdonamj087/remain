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
