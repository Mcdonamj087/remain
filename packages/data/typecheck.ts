import { createRoutineRepository } from "@remain/data"
import type { SQLiteDatabase } from "expo-sqlite"
declare const db: SQLiteDatabase
const repository = createRoutineRepository(db)
repository.save({ id: "1", name: "Walk" })
// @ts-expect-error repository IDs must be strings
repository.save({ id: 1, name: "Walk" })
// @ts-expect-error repository names are required
repository.save({ id: "1" })
const names: Promise<{ id: string; name: string }[]> = repository.list()
void names
