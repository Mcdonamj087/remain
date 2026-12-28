import { test } from "node:test"
import assert from "node:assert/strict"
import { routineTitle, saveRoutine, type Routine } from "@remain/domain"
test("routine names are trimmed and invalid names are rejected", () => {
  assert.equal(routineTitle("  Movement  "), "Movement")
  assert.throws(() => routineTitle("  "))
  assert.throws(() => routineTitle("x".repeat(81)))
})
test("save use case depends only on the repository contract", async () => {
  const calls: Routine[] = []
  await saveRoutine(
    {
      save: async (value) => {
        calls.push(value)
      }
    },
    "1",
    "  Move  "
  )
  assert.deepEqual(calls, [{ id: "1", name: "Move" }])
})
