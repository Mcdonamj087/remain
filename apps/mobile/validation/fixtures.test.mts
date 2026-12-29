// eslint-disable-next-line no-restricted-imports -- Node runs this test directly without Metro alias resolution.
import { prepareSample } from "./fixtures.ts"
import { test } from "node:test"
import assert from "node:assert/strict"
import { DatabaseSync } from "node:sqlite"
import { migrate, type MigrationDatabase } from "@remain/data/migrations"

function adapter(db: DatabaseSync): MigrationDatabase {
  return {
    async withExclusiveTransactionAsync(task) {
      db.exec("BEGIN")
      try {
        await task({
          async getFirstAsync<T>(sql: string) {
            return (db.prepare(sql).get() as T | undefined) ?? null
          },
          async execAsync(sql) {
            db.exec(sql)
          },
          async runAsync(sql, ...values) {
            db.prepare(sql).run(...values)
          }
        })
        db.exec("COMMIT")
      } catch (error) {
        if (db.isTransaction) db.exec("ROLLBACK")
        throw error
      }
    }
  }
}
test("load preserves edits, reset restores examples, clear stays empty and legacy upgrades", async (t) => {
  const db = new DatabaseSync(":memory:")
  t.after(() => db.close())
  const sample = adapter(db)
  const names = () =>
    db
      .prepare("SELECT name FROM routines ORDER BY id")
      .all()
      .map((row) => row.name)
  const originals = ["Morning strength", "Evening mobility"]
  await prepareSample(sample, "load")
  await migrate(sample)
  assert.deepEqual(names(), originals)
  db.exec("UPDATE routines SET name='Edited' WHERE id='sample-a'")
  await prepareSample(sample, "load")
  assert.deepEqual(names(), ["Edited", "Evening mobility"])
  await prepareSample(sample, "reset")
  assert.deepEqual(names(), originals)
  await prepareSample(sample, "clear")
  await migrate(sample)
  assert.deepEqual(names(), [])
  await prepareSample(sample, "legacy")
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 1)
  await migrate(sample)
  assert.deepEqual(names(), originals)
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 2)
  db.exec("PRAGMA user_version=3")
  await assert.rejects(prepareSample(sample, "clear"), /Unsupported/)
  assert.deepEqual(names(), originals)
})
