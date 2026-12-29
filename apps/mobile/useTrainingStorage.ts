import { saveRoutine } from "@remain/domain"
import { useEffect, useState } from "react"
import { openDatabaseAsync } from "expo-sqlite"
import {
  createExerciseRepository,
  createRoutineRepository,
  migrate,
  NewerDatabaseError
} from "@remain/data"

function openDefaultDatabase() {
  return openDatabaseAsync("remain-spike.db", { useNewConnection: true })
}

async function openStorage(openDatabase: typeof openDefaultDatabase) {
  const db = await openDatabase()
  try {
    await migrate(db)
    const routines = createRoutineRepository(db)
    const exercises = createExerciseRepository(db)
    const items = await routines.list()
    const catalog = await exercises.list()
    if (!catalog.length) throw new Error("Missing catalog")
    const schema = (
      await db.getFirstAsync<{ user_version: number }>("PRAGMA user_version")
    )?.user_version
    return { db, routines, items, catalog, schema, listExercises: exercises.list }
  } catch (error) {
    await db.closeAsync()
    throw error
  }
}

type StorageState =
  | { status: "loading" }
  | { status: "ready"; storage: Awaited<ReturnType<typeof openStorage>> }
  | { status: "error"; newer: boolean }

export function useTrainingStorage(openDatabase = openDefaultDatabase) {
  const [state, setState] = useState<StorageState>({ status: "loading" })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    // React can clean up this effect before SQLite finishes opening. Ignore late
    // results but still close the connection owned by this particular attempt.
    let active = true
    const opening = openStorage(openDatabase)
    opening.then(
      (storage) => {
        if (active) setState({ status: "ready", storage })
      },
      (error) => {
        if (active)
          setState({ status: "error", newer: error instanceof NewerDatabaseError })
      }
    )
    return () => {
      active = false
      void opening.then((storage) => storage.db.closeAsync()).catch(() => undefined)
    }
  }, [attempt, openDatabase])
  function retry() {
    setState({ status: "loading" })
    setAttempt((value) => value + 1)
  }
  async function rename(id: string, value: string) {
    if (state.status !== "ready") throw new Error("Storage unavailable")
    await saveRoutine(state.storage.routines, id, value)
    setState((current) => {
      if (current.status !== "ready" || current.storage.db !== state.storage.db)
        return current
      const items = current.storage.items.map((item) =>
        item.id === id ? { ...item, name: value.trim() } : item
      )
      return { status: "ready", storage: { ...current.storage, items } }
    })
  }
  return { state, retry, rename }
}
