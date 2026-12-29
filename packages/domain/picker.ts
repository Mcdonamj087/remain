import type { Exercise } from "@remain/domain/catalog"

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[-\s]+/g, " ")
    .trim()
}

export function searchExercises(exercises: readonly Exercise[], query: string) {
  const needle = normalize(query)
  if (!needle) return exercises
  return exercises.filter(({ name, aliases }) =>
    [name, ...aliases].some((term) => normalize(term).includes(needle))
  )
}

// Selection lives outside the filtered results. A reselected item goes to the end.
export function toggleExercise(selection: readonly Exercise[], exercise: Exercise) {
  return selection.some((item) => item.id === exercise.id)
    ? selection.filter((item) => item.id !== exercise.id)
    : [...selection, exercise]
}

// Stored JSON can outlive the code that validated it. Check only the fields this
// screen renders so missing media never prevents someone from picking a movement.
export function canDisplayExercises(items: readonly Exercise[]) {
  const present = (value: string) =>
    typeof value === "string" && value.trim().length > 0
  return (
    items.length > 0 &&
    new Set(items.map((item) => item?.id)).size === items.length &&
    items.every(
      (item) =>
        item &&
        present(item.id) &&
        present(item.name) &&
        [item.aliases, item.equipmentOptions, item.muscles].every(
          (values) =>
            Array.isArray(values) && values.length > 0 && values.every(present)
        )
    )
  )
}
