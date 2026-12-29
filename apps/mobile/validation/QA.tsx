import { useCallback, useRef, useState } from "react"
import { Alert } from "react-native"
import { openDatabaseAsync } from "expo-sqlite"
import Storage from "expo-sqlite/kv-store"
import { Button, Card, Label } from "@remain/ui"
import { TrainingScreen } from "@/Training"
import { prepareSample, type Action } from "@/validation/fixtures"

const modeKey = "training.qa.sample"
function openSample() {
  return openDatabaseAsync("t03-sample.db", { useNewConnection: true })
}

export default function QA() {
  const [sample, setSample] = useState(() => {
    try {
      return Storage.getItemSync(modeKey) === "yes"
    } catch {
      return false
    }
  })
  const [revision, setRevision] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [busy, setBusy] = useState(false)
  const failNextRead = useRef(false)
  const beforePickerLoad = useCallback(async () => {
    if (!failNextRead.current) return
    failNextRead.current = false
    await new Promise((resolve) => setTimeout(resolve, 1000))
    throw new Error("Simulated local read failure")
  }, [])
  const running = useRef(false)

  async function apply(action: Action | "normal" | "sample") {
    if (running.current) return
    running.current = true
    setBusy(true)
    try {
      if (action !== "normal" && action !== "sample") {
        const db = await openSample()
        try {
          await prepareSample(db, action)
        } finally {
          await db.closeAsync()
        }
      }
      const next = action !== "normal"
      Storage.setItemSync(modeKey, next ? "yes" : "no")
      setSample(next)
      setRevision((n) => n + 1)
      setExpanded(false)
    } catch {
      Alert.alert("Couldn’t change test data", "Try again or switch to normal data.")
    } finally {
      running.current = false
      setBusy(false)
    }
  }

  function confirm(action: "reset" | "clear" | "legacy") {
    Alert.alert(
      action === "legacy"
        ? "Simulate legacy database?"
        : action === "reset"
          ? "Reset sample data?"
          : "Clear sample data?",
      "This replaces your sample routines. Your normal data stays unchanged.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Continue", style: "destructive", onPress: () => void apply(action) }
      ]
    )
  }
  return (
    <TrainingScreen
      key={revision}
      beforePickerLoad={beforePickerLoad}
      openDatabase={sample ? openSample : undefined}
      tools={(storage) => (
        <Card>
          <Button
            title={expanded ? "Close developer menu" : "Developer menu"}
            disabled={busy}
            onPress={() => setExpanded(!expanded)}
          />
          {expanded && (
            <>
              <Label>
                {sample ? "Sample" : "Normal"} data ·{" "}
                {storage
                  ? `Schema ${storage.schema} · ${storage.items.length} routines · ${storage.catalog.length} active exercises`
                  : "Storage unavailable"}
              </Label>
              <Button
                title="Fail next library read"
                onPress={() => {
                  failNextRead.current = true
                  setExpanded(false)
                  Alert.alert(
                    "Next library read will fail",
                    "Open New routine, then Add exercises. Try again will read the real library."
                  )
                }}
              />
              <Button
                title="Load sample routines"
                disabled={busy}
                onPress={() => apply("load")}
              />
              <Button
                title={sample ? "Switch to normal data" : "Switch to sample data"}
                disabled={busy}
                onPress={() => apply(sample ? "normal" : "sample")}
              />
              <Button
                title="Reset sample data"
                disabled={busy}
                onPress={() => confirm("reset")}
              />
              <Button
                title="Clear sample data"
                disabled={busy}
                onPress={() => confirm("clear")}
              />
              <Button
                title="Simulate legacy database"
                disabled={busy}
                onPress={() => confirm("legacy")}
              />
            </>
          )}
        </Card>
      )}
    />
  )
}
