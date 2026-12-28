// Test-only entry selected with ENTRY_FILE for an Android release validation APK.
// This file is never imported by the application entry point.
import { useEffect } from "react"
import { Text, View } from "react-native"
import { registerRootComponent } from "expo"
import * as SQLite from "expo-sqlite"
import { createRoutineRepository, migrate } from "@remain/data"

let validationStarted = false
function Validation() {
  useEffect(() => {
    if (validationStarted) return
    validationStarted = true
    ;(async () => {
      let db: SQLite.SQLiteDatabase | undefined
      try {
        db = await SQLite.openDatabaseAsync("remain-android-validation-v2.db")
        const version = await db.getFirstAsync<{ user_version: number }>(
          "PRAGMA user_version"
        )
        if (!version) throw new Error("Could not read the database version.")
        const first = version.user_version === 0
        if (first)
          await db.execAsync(
            "CREATE TABLE routines (id TEXT PRIMARY KEY NOT NULL, name TEXT NOT NULL); INSERT INTO routines VALUES ('seed', 'Existing routine');"
          )
        await migrate(db)
        const repository = createRoutineRepository(db)
        const before = await repository.list()
        if (
          !before.some((item) => item.id === "seed" && item.name === "Existing routine")
        )
          throw new Error("seeded migration lost data")
        if (
          !first &&
          !before.some((item) => item.id === "saved" && item.name === "Saved offline")
        )
          throw new Error("saved routine did not survive relaunch")
        await repository.save({ id: "saved", name: "Saved offline" })
        const after = await repository.list()
        if (!after.some((item) => item.id === "saved" && item.name === "Saved offline"))
          throw new Error("repository save failed")
        console.log(
          first
            ? "REMAIN_ANDROID_VALIDATION_FIRST_PASS"
            : "REMAIN_ANDROID_VALIDATION_RELAUNCH_PASS"
        )
      } catch (error) {
        console.error("REMAIN_ANDROID_VALIDATION_FAIL", String(error))
      } finally {
        if (db) await db.closeAsync()
      }
    })()
  }, [])
  return (
    <View>
      <Text>Local storage validation</Text>
    </View>
  )
}
registerRootComponent(Validation)
