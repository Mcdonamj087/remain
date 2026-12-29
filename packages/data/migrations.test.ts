import { starter } from "@remain/domain/starter"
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
test("migration creates schema and remains idempotent", async () => {
  const db = new DatabaseSync(":memory:")
  await migrate(adapter(db))
  await migrate(adapter(db))
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 2)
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
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 2)
  db.close()
})
test("newer schemas are rejected without changing data", async () => {
  const db = new DatabaseSync(":memory:")
  db.exec("PRAGMA user_version = 3")
  await assert.rejects(migrate(adapter(db)), /newer version/)
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 3)
  db.close()
})
test("migration failure rolls back schema and version", async () => {
  const db = new DatabaseSync(":memory:")
  db.exec("CREATE TABLE exercises(bad_column TEXT)")
  await assert.rejects(migrate(adapter(db)), /already exists/)
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 0)
  assert.equal(
    db.prepare("SELECT name FROM sqlite_master WHERE name = 'routines'").get(),
    undefined
  )
  db.close()
})

test("v1 routines survive catalog installation, retirement and retry", async (t) => {
  const db = new DatabaseSync(":memory:")
  t.after(() => db.close())
  db.exec(`CREATE TABLE routines(id TEXT PRIMARY KEY NOT NULL,name TEXT NOT NULL);
 INSERT INTO routines VALUES ('legacy','My routine'); PRAGMA user_version=1;`)
  await migrate(adapter(db))
  assert.equal(
    db.prepare("SELECT count(*) AS n FROM exercises WHERE active=1").get()?.n,
    4
  )
  const next = structuredClone(starter)
  next.version++
  const removed = next.exercises.pop()!
  next.exercises[0].name = "O'Brien's squat"
  await migrate(adapter(db), next)
  await migrate(adapter(db), next)
  assert.equal(
    db.prepare("SELECT active FROM exercises WHERE id=?").get(removed.id)?.active,
    0
  )
  assert.equal(db.prepare("SELECT count(*) AS n FROM exercises").get()?.n, 4)
  assert.equal(
    db.prepare("SELECT details FROM exercises WHERE id=?").get(next.exercises[0].id)
      ?.details,
    JSON.stringify(next.exercises[0])
  )
  assert.equal(
    db.prepare("SELECT name FROM routines WHERE id='legacy'").get()?.name,
    "My routine"
  )
  await assert.rejects(migrate(adapter(db)), /newer version/)
  assert.equal(db.prepare("SELECT version FROM catalog_revision").get()?.version, 2)
})

test("interrupted update restores the previous catalog and allows a clean retry", async (t) => {
  const db = new DatabaseSync(":memory:")
  t.after(() => db.close())
  await migrate(adapter(db))
  const before = db.prepare("SELECT * FROM exercises ORDER BY id").all()
  const next = structuredClone(starter)
  next.version++
  next.exercises.reverse()
  db.exec(`CREATE TRIGGER interrupt BEFORE INSERT ON exercises WHEN NEW.position=2
 BEGIN SELECT RAISE(ABORT,'simulated write failure'); END`)
  await assert.rejects(migrate(adapter(db), next), /simulated write failure/)
  assert.deepEqual(db.prepare("SELECT * FROM exercises ORDER BY id").all(), before)
  assert.equal(db.prepare("SELECT version FROM catalog_revision").get()?.version, 1)
  db.exec("DROP TRIGGER interrupt")
  await migrate(adapter(db), next)
  assert.equal(
    db.prepare("SELECT id FROM exercises WHERE position=0").get()?.id,
    next.exercises[0].id
  )
})

test("invalid catalog cannot leave a partially installed database", async (t) => {
  const db = new DatabaseSync(":memory:")
  t.after(() => db.close())
  await assert.rejects(
    migrate(adapter(db), { ...starter, exercises: [] }),
    /Invalid exercise catalog/
  )
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 0)
  assert.equal(db.prepare("SELECT count(*) AS n FROM sqlite_master").get()?.n, 0)
  await migrate(adapter(db))
})

test("full storage leaves the v1 routine available for a later upgrade", async (t) => {
  const db = new DatabaseSync(":memory:")
  t.after(() => db.close())
  db.exec(
    "CREATE TABLE routines(id TEXT PRIMARY KEY NOT NULL,name TEXT NOT NULL); INSERT INTO routines VALUES ('a','Movement'); PRAGMA user_version=1; PRAGMA max_page_count=3"
  )
  await assert.rejects(migrate(adapter(db)), /full/)
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 1)
  assert.equal(
    db.prepare("SELECT name FROM routines WHERE id='a'").get()?.name,
    "Movement"
  )
  db.exec("PRAGMA max_page_count=100")
  await migrate(adapter(db))
  assert.equal(db.prepare("PRAGMA user_version").get()?.user_version, 2)
})
