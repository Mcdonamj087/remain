export interface MigrationDatabase {
  withTransactionAsync(task: () => Promise<void>): Promise<void>
  getFirstAsync(sql: string): Promise<{ user_version: number } | null>
  execAsync(sql: string): Promise<void>
}

export async function migrate(sqlite: MigrationDatabase) {
  await sqlite.withTransactionAsync(async () => {
    const row = await sqlite.getFirstAsync("PRAGMA user_version")
    if (!row) throw new Error("Could not read the database version.")
    if (row.user_version > 1)
      throw new Error("Database was created by a newer version.")
    if (row.user_version < 1) {
      await sqlite.execAsync(
        "CREATE TABLE IF NOT EXISTS routines (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL); PRAGMA user_version = 1;"
      )
    }
  })
}
