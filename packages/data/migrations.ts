import { catalogErrors, type Catalog } from "@remain/domain/catalog"
import { starter } from "@remain/domain/starter"

interface Transaction {
  getFirstAsync<T>(sql: string): Promise<T | null>
  execAsync(sql: string): Promise<void>
  runAsync(sql: string, ...values: (string | number)[]): Promise<unknown>
}

export interface MigrationDatabase {
  withExclusiveTransactionAsync(task: (tx: Transaction) => Promise<void>): Promise<void>
}

export class NewerDatabaseError extends Error {
  constructor() {
    super("Database was created by a newer version.")
  }
}

async function installCatalog(tx: Transaction, catalog: Catalog) {
  const installed = await tx.getFirstAsync<{ version: number }>(
    "SELECT version FROM catalog_revision WHERE id = 1"
  )
  if (installed && installed.version > catalog.version) throw new NewerDatabaseError()
  if (catalogErrors(catalog, "internal", []).length)
    throw new Error("Invalid exercise catalog.")
  if (installed?.version === catalog.version) return

  // Retain retired IDs so existing plans can still resolve them.
  await tx.execAsync("UPDATE exercises SET active = 0")
  for (const [position, exercise] of catalog.exercises.entries()) {
    // The ? placeholders bind values separately from SQL. On an ID conflict,
    // SQLite exposes the incoming row as "excluded", so we can refresh it in place.
    await tx.runAsync(
      `INSERT INTO exercises (id, details, position, active) VALUES (?, ?, ?, 1)
       ON CONFLICT(id) DO UPDATE SET
         details = excluded.details, position = excluded.position, active = 1`,
      exercise.id,
      JSON.stringify(exercise),
      position
    )
  }
  await tx.runAsync(
    `INSERT INTO catalog_revision (id, version) VALUES (1, ?)
     ON CONFLICT(id) DO UPDATE SET version = excluded.version`,
    catalog.version
  )
}

export async function migrate(sqlite: MigrationDatabase, catalog: Catalog = starter) {
  // Run every statement on tx so schema and catalog changes commit or roll back together.
  // SQLite user_version tracks table structure. Catalog content has its own revision.
  await sqlite.withExclusiveTransactionAsync(async (tx) => {
    const row = await tx.getFirstAsync<{ user_version: number }>("PRAGMA user_version")
    if (!row) throw new Error("Could not read the database version.")
    if (row.user_version > 2) throw new NewerDatabaseError()
    if (row.user_version < 1) {
      // Early prototypes had routines but no version marker. Keep those rows intact.
      await tx.execAsync(
        "CREATE TABLE IF NOT EXISTS routines (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL)"
      )
    }
    if (row.user_version < 2) {
      await tx.execAsync(`
        -- One row per stable movement ID. CHECK rejects invalid positions and flags
        -- even when a writer bypasses Drizzle.
        CREATE TABLE exercises (
          id TEXT PRIMARY KEY NOT NULL,
          details TEXT NOT NULL,
          position INTEGER NOT NULL CHECK(position >= 0),
          active INTEGER NOT NULL CHECK(active IN (0, 1))
        );
        -- A primary key restricted to 1 permits just one installed bundle revision.
        CREATE TABLE catalog_revision (
          id INTEGER PRIMARY KEY CHECK(id = 1),
          version INTEGER NOT NULL CHECK(version > 0)
        );
        PRAGMA user_version = 2;
      `)
    }
    await installCatalog(tx, catalog)
  })
}
