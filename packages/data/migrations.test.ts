import { test } from "node:test"
import assert from "node:assert/strict"
import { DatabaseSync } from "node:sqlite"
import { migrate, type MigrationDatabase } from "@remain/data/migrations"

function adapter(db: DatabaseSync): MigrationDatabase {
  return {
    async withTransactionAsync(task) {
      db.exec("BEGIN")
      try {
        await task()
        db.exec("COMMIT")
      } catch (error) {
        db.exec("ROLLBACK")
        throw error
      }
    },
    async getFirstAsync(sql) {
      const version = db.prepare(sql).get()?.user_version
      return typeof version === "number" ? { user_version: version } : null
    },
    async execAsync(sql) {
      db.exec(sql)
    }
  }
}
test("migration creates schema and remains idempotent", async () => {
  const db = new DatabaseSync(":memory:")
  await migrate(adapter(db))
  await migrate(adapter(db))
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 1)
  db.prepare("INSERT INTO routines VALUES (?, ?)").run("a", "Movement")
  assert.equal(
    db.prepare("SELECT name FROM routines WHERE id = ?").get("a")?.name,
    "Movement"
  )
  db.close()
})
test("migration preserves a seeded unversioned database", async () => {
  const db = new DatabaseSync(":memory:")
  db.exec(
    "CREATE TABLE routines (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL); INSERT INTO routines VALUES ('a', 'Movement')"
  )
  await migrate(adapter(db))
  assert.equal(
    db.prepare("SELECT name FROM routines WHERE id = ?").get("a")?.name,
    "Movement"
  )
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 1)
  db.close()
})
test("newer schemas are rejected without changing data", async () => {
  const db = new DatabaseSync(":memory:")
  db.exec("PRAGMA user_version = 2")
  await assert.rejects(migrate(adapter(db)), /newer version/)
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 2)
  db.close()
})
test("migration failure rolls back schema and version", async () => {
  const db = new DatabaseSync(":memory:")
  const wrapped = adapter(db)
  wrapped.execAsync = async (sql) => {
    db.exec(sql)
    throw new Error("simulated failure")
  }
  await assert.rejects(migrate(wrapped), /simulated failure/)
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 0)
  assert.equal(
    db.prepare("SELECT name FROM sqlite_master WHERE name = 'routines'").get(),
    undefined
  )
  db.close()
})
