import assert from "node:assert/strict"
import { test } from "node:test"
import { catalogErrors } from "@remain/domain/catalog"
import { starter } from "@remain/domain/starter"

test("offline starter data supports four distinct movements and both lunge options", () => {
  assert.deepEqual(catalogErrors(starter, "internal", []), [])
  assert.equal(starter.exercises.length, 4)
  const rdl = starter.exercises.find((item) => item.aliases.includes("RDL"))
  assert.equal(rdl?.name, "Dumbbell Romanian deadlift")
  assert.ok(rdl.aliases.includes("Dumbbell RDL"))
  assert.deepEqual(
    starter.exercises.find((item) => item.name === "Reverse lunge")?.equipmentOptions,
    ["Bodyweight", "Dumbbells"]
  )
  assert.equal(catalogErrors(starter, "release", []).length, 4)
})

test("duplicate identifiers, ambiguous names and absent equipment fail validation", () => {
  const data = structuredClone(starter)
  const [first, second] = data.exercises
  second.id = first.id
  second.aliases = [first.name.toUpperCase()]
  second.equipmentOptions = []
  const errors = catalogErrors(data, "internal", [])
  assert.equal(errors.length, 3)
})

test("release checks verify both the local asset and documented rights", () => {
  const data = structuredClone(starter)
  data.exercises = data.exercises.slice(0, 1)
  const item = data.exercises[0]
  item.guidance = {
    setup: "fixture",
    steps: ["one", "two", "three"],
    easier: "a",
    harder: "b",
    caution: "c",
    stopIf: "d"
  }
  item.review = { reviewer: "Test reviewer", date: "2026-01-01" }
  item.mediaKeys = ["demo"]
  assert.ok(catalogErrors(data, "release", []).length)
  data.media.demo = {
    source: "fixture",
    license: "test",
    attribution: "test",
    rightsVerified: false
  }
  assert.ok(catalogErrors(data, "release", ["demo"]).length)
  data.media.demo.rightsVerified = true
  assert.deepEqual(catalogErrors(data, "release", ["demo"]), [])
  assert.ok(catalogErrors(data, "release", []).length)
  item.review = null
  assert.ok(catalogErrors(data, "release", ["demo"]).length)
})
