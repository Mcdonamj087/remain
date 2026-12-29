import { test } from "node:test"
import assert from "node:assert/strict"
import { starter } from "@remain/domain/starter"
import {
  canDisplayExercises,
  searchExercises,
  toggleExercise
} from "@remain/domain/picker"

const all = starter.exercises
const [squat, hinge, lunge, push] = all
test("picker searches local names and aliases independent of case, spacing and hyphens", () => {
  for (const query of [" rDl ", "Dumbbell   RDL", "ROMANIAN"])
    assert.deepEqual(searchExercises(all, query), [hinge])
  for (const query of ["pushup", "push up", "push-up"])
    assert.deepEqual(searchExercises(all, query), [push])
  assert.deepEqual(searchExercises(all, "backward"), [lunge])
  assert.deepEqual(searchExercises(all, "  "), all)
  assert.deepEqual(searchExercises(all, "burpee"), [])
})
test("filters never drop selections and reselecting by ID moves an exercise to the end", () => {
  const selected = toggleExercise([hinge], squat)
  assert.deepEqual(searchExercises(selected, "burpee"), [])
  const remaining = toggleExercise(selected, { ...hinge })
  assert.deepEqual(remaining, [squat])
  assert.deepEqual(toggleExercise(remaining, hinge), [squat, hinge])
  assert.deepEqual(selected, [hinge, squat])
})
test("picker accepts text-only rows and rejects unusable or duplicate records", () => {
  assert.ok(canDisplayExercises(all))
  for (const rows of [
    [],
    [squat, squat],
    [{ ...hinge, aliases: [" "] }],
    [{ ...squat, muscles: [] }]
  ]) {
    assert.equal(canDisplayExercises(rows), false)
  }
})
