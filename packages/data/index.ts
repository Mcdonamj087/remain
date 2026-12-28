import { drizzle } from "drizzle-orm/expo-sqlite"
import { sqliteTable, text } from "drizzle-orm/sqlite-core"
import type { SQLiteDatabase } from "expo-sqlite"
export { migrate } from "@remain/data/migrations"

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
    async save(routine: typeof routines.$inferInsert) {
      await db
        .insert(routines)
        .values(routine)
        .onConflictDoUpdate({ target: routines.id, set: { name: routine.name } })
    }
  }
}
