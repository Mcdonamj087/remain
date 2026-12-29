import type { MigrationDatabase } from "@remain/data/migrations"
export type Action = "load" | "reset" | "clear" | "legacy"

export async function prepareSample(db: MigrationDatabase, action: Action) {
  await db.withExclusiveTransactionAsync(async (tx) => {
    const version = await tx.getFirstAsync<{ user_version: number }>(
      "PRAGMA user_version"
    )
    if (!version || ![0, 1, 2].includes(version.user_version))
      throw new Error("Unsupported sample schema")
    if (action === "legacy") {
      await tx.execAsync(
        "DROP TABLE IF EXISTS exercises; DROP TABLE IF EXISTS catalog_revision; DROP TABLE IF EXISTS routines;"
      )
    }
    if (version.user_version === 0 || action === "legacy") {
      await tx.execAsync(
        "CREATE TABLE routines(id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL); PRAGMA user_version=1;"
      )
    }
    if (action === "clear" || action === "reset")
      await tx.execAsync("DELETE FROM routines")
    if (action !== "clear") {
      await tx.execAsync(
        `INSERT INTO routines VALUES ('sample-a','Morning strength'),('sample-b','Evening mobility') ON CONFLICT(id) DO NOTHING`
      )
    }
  })
}
