import { drizzle } from "drizzle-orm/expo-sqlite"
import { eq } from "drizzle-orm"
import type { Exercise } from "@remain/domain/catalog"
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core"
import type { SQLiteDatabase } from "expo-sqlite"
export { migrate, NewerDatabaseError } from "@remain/data/migrations"

// Drizzle maps rows to TypeScript. migrations.ts creates these tables on the device.
// A routine keeps its ID through renames, including name-only plans from version 1.
export const routines = sqliteTable("routines", {
  id: text("id").primaryKey().notNull(),
  name: text("name").notNull()
})

export function createRoutineRepository(sqlite: SQLiteDatabase) {
  const db = drizzle(sqlite)
  return {
    async list() {
      return await db.select().from(routines)
    },
    // $inferInsert derives the input from the columns above. A matching ID updates only the name.
    async save(routine: typeof routines.$inferInsert) {
      await db
        .insert(routines)
        .values(routine)
        .onConflictDoUpdate({ target: routines.id, set: { name: routine.name } })
    }
  }
}

export const exercises = sqliteTable("exercises", {
  id: text("id").primaryKey().notNull(),
  // SQLite stores JSON as text. Drizzle parses it, while $type supplies compile-time
  // types only. Validate the catalog before writing it.
  details: text("details", { mode: "json" }).$type<Exercise>().notNull(),
  // Keep bundle order independent of row insertion order.
  position: integer("position").notNull(),
  // Drizzle maps SQLite 0 and 1 to false and true. Retired rows stay addressable by ID.
  active: integer("active", { mode: "boolean" }).notNull()
})

export function createExerciseRepository(sqlite: SQLiteDatabase) {
  const db = drizzle(sqlite)
  return {
    async list() {
      const rows = await db
        .select({ details: exercises.details })
        .from(exercises)
        .where(eq(exercises.active, true))
        .orderBy(exercises.position)
      return rows.map((row) => row.details)
    },
    async findById(id: string) {
      return db
        .select({ details: exercises.details })
        .from(exercises)
        .where(eq(exercises.id, id))
        .get()?.details
    }
  }
}
