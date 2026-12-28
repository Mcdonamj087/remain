// Domain rules deliberately have no dependency on React, Expo, or storage.
export interface Routine {
  id: string
  name: string
}

export interface RoutineRepository {
  save: (routine: Routine) => Promise<void>
}

export function routineTitle(value: string) {
  const title = value.trim()
  if (!title) throw new Error("Add a name for your routine.")
  if (title.length > 80) throw new Error("Use 80 characters or fewer.")
  return title
}
export async function saveRoutine(
  repository: RoutineRepository,
  id: string,
  value: string
) {
  const name = routineTitle(value)
  await repository.save({ id, name })
}
