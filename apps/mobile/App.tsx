import React, { useEffect, useState } from "react"
import { ScrollView, TextInput, View } from "react-native"
import * as SQLite from "expo-sqlite"
import { Card, Button, Label, ThemeProvider, useTokens } from "@remain/ui"
import { createRoutineRepository, migrate } from "@remain/data"
import { saveRoutine, type Routine } from "@remain/domain"
import { MotionStudy } from "@/MotionStudy"

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

function AppContent() {
  const t = useTokens()
  const [repo, setRepo] = useState<ReturnType<typeof createRoutineRepository> | null>(
    null
  )
  const [items, setItems] = useState<Routine[]>([])
  const [name, setName] = useState(""),
    [error, setError] = useState(""),
    [page, setPage] = useState<"today" | "motion">("today")
  useEffect(() => {
    let alive = true
    let db: SQLite.SQLiteDatabase | undefined
    ;(async () => {
      try {
        db = await SQLite.openDatabaseAsync("remain-spike.db")
        await migrate(db)
        const r = createRoutineRepository(db)
        const list = await r.list()
        if (alive) {
          setRepo(r)
          setItems(list)
        }
      } catch {
        if (alive)
          setError(
            "Could not open local storage. Close and reopen the app to try again."
          )
      }
    })()
    return () => {
      alive = false
      if (db) db.closeAsync()
    }
  }, [])
  async function add() {
    if (!repo) return
    try {
      setError("")
      await saveRoutine(
        repo,
        String(Date.now()) + Math.random().toString(36).slice(2),
        name
      )
      setItems(await repo.list())
      setName("")
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save on this device.")
    }
  }
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        padding: 24,
        paddingTop: 72,
        gap: 18,
        backgroundColor: t.surface
      }}
      keyboardShouldPersistTaps="handled"
    >
      <Label heading>Remain</Label>
      <Label muted>A life in progress.</Label>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        <Button title="Today" onPress={() => setPage("today")} />
        <Button title="Motion study" onPress={() => setPage("motion")} />
      </View>
      {page === "today" ? (
        <>
          <Card>
            <Label heading>What fits today?</Label>
            <Label muted>A small action is available whenever you return.</Label>
          </Card>
          <Card>
            <Label heading>Your routines</Label>
            {!repo && !error ? <Label>Opening local storage…</Label> : null}
            {repo && items.length === 0 ? (
              <Label muted>No routines yet. Add a name to try local saving.</Label>
            ) : null}
            {items.map((item) => (
              <Label key={item.id}>{item.name}</Label>
            ))}
            <TextInput
              accessibilityLabel="Routine name"
              value={name}
              onChangeText={setName}
              placeholder="Routine name"
              placeholderTextColor={t.muted}
              maxLength={80}
              style={{
                minHeight: 48,
                borderWidth: 1,
                borderColor: t.muted,
                borderRadius: 10,
                paddingHorizontal: 12,
                color: t.text
              }}
            />
            <Button title="Save routine" disabled={!repo} onPress={add} />
          </Card>
        </>
      ) : (
        <MotionStudy />
      )}
      {error ? <Label>{error}</Label> : null}
    </ScrollView>
  )
}
