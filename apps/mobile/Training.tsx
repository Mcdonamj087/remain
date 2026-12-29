import styled from "@emotion/native"
import { useEffect, useState } from "react"
import {
  BackHandler,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View
} from "react-native"
import { Button, Card, ThemeProvider, useTokens, space, fontSize } from "@remain/ui"

import { useTrainingStorage } from "@/useTrainingStorage"
import { routineTitle, type Routine } from "@remain/domain"

type TrainingRoute = "routines" | "newRoutine"

const Screen = styled(Platform.OS === "ios" ? SafeAreaView : View)({
  flex: 1
})
const Content = styled(View)({ padding: space[20], gap: space[20] })
const Heading = styled(Text)({
  fontSize: fontSize.displayCompact,
  fontWeight: "800",
  letterSpacing: -1
})
const SubtitleText = styled(Text)({
  fontSize: fontSize.sectionTitle,
  fontWeight: "700"
})
function Subtitle(props: React.ComponentProps<typeof Text>) {
  const colors = useTokens()
  return <SubtitleText {...props} style={[{ color: colors.text }, props.style]} />
}
function Detail(props: React.ComponentProps<typeof Text>) {
  const colors = useTokens()
  return (
    <Text
      {...props}
      style={[{ fontSize: fontSize.body, color: colors.muted }, props.style]}
    />
  )
}
const TitleRow = styled(View)({
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: space[8]
})

function SavedPlan({
  item,
  onRename
}: {
  item: Routine
  onRename: (value: string) => Promise<void>
}) {
  const colors = useTokens()
  const [name, setName] = useState(item.name)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)
  async function save() {
    try {
      routineTitle(name)
    } catch {
      setError("Use a name between 1 and 80 characters.")
      return
    }
    setSaving(true)
    try {
      await onRename(name)
      setName(name.trim())
      setEditing(false)
      setError("")
    } catch {
      setError("Couldn’t save the name. Try again.")
    } finally {
      setSaving(false)
    }
  }
  return (
    <Card>
      {editing ? (
        <>
          <TextInput
            accessibilityLabel="Routine name"
            autoFocus
            editable={!saving}
            value={name}
            onChangeText={setName}
            style={{
              color: colors.text,
              minHeight: 48,
              fontSize: fontSize.sectionTitle
            }}
          />
          {error && <Detail accessibilityRole="alert">{error}</Detail>}
          <Button title="Save name" disabled={saving} onPress={save} />
          <Button
            title="Cancel"
            disabled={saving}
            onPress={() => {
              setName(item.name)
              setEditing(false)
              setError("")
            }}
          />
        </>
      ) : (
        <>
          <Subtitle>{item.name}</Subtitle>
          <Detail>0 exercises</Detail>
          <Button title="Rename" onPress={() => setEditing(true)} />
        </>
      )}
    </Card>
  )
}

export default function Training() {
  return <TrainingScreen />
}

export function TrainingScreen(props: React.ComponentProps<typeof TrainingContent>) {
  return (
    <ThemeProvider>
      <TrainingContent {...props} />
    </ThemeProvider>
  )
}

function TrainingContent({
  openDatabase,
  tools
}: {
  tools?: (
    storage:
      | Extract<
          ReturnType<typeof useTrainingStorage>["state"],
          { status: "ready" }
        >["storage"]
      | null
  ) => React.ReactNode
  openDatabase?: Parameters<typeof useTrainingStorage>[0]
}) {
  const { state, retry, rename } = useTrainingStorage(openDatabase)
  const colors = useTokens()
  const scheme = useColorScheme()
  const { fontScale } = useWindowDimensions()
  const [route, setRoute] = useState<TrainingRoute>("routines")
  const building = route === "newRoutine"
  useEffect(() => {
    if (!building) return
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      setRoute("routines")
      return true
    })
    return () => subscription.remove()
  }, [building])
  const storage = state.status === "ready" ? state.storage : null
  return (
    <Screen style={{ backgroundColor: colors.surface }}>
      <StatusBar barStyle={scheme === "dark" ? "light-content" : "dark-content"} />
      <ScrollView
        key={route}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        {/* Refresh native text measurements when Dynamic Type changes in place. */}
        <Content key={fontScale}>
          {building ? (
            <Button title="Back to routines" onPress={() => setRoute("routines")} />
          ) : (
            <Detail>{openDatabase ? "Training · Sample data" : "Training"}</Detail>
          )}
          {!building && tools?.(storage)}
          <TitleRow>
            <Heading
              style={{ color: colors.text }}
              accessibilityRole="header"
              dynamicTypeRamp="largeTitle"
            >
              {building ? "New routine" : "Routines"}
            </Heading>
            {!building && storage && (
              <Button title="New routine" onPress={() => setRoute("newRoutine")} />
            )}
          </TitleRow>
          {state.status === "loading" ? (
            <Detail>Opening local library…</Detail>
          ) : state.status === "error" ? (
            <Card>
              <Subtitle accessibilityRole="alert">
                {state.newer
                  ? "Update Remain to open this newer database."
                  : "Couldn’t open local storage."}
              </Subtitle>
              {!state.newer && <Button title="Try again" onPress={retry} />}
            </Card>
          ) : building ? (
            <Card>
              <Subtitle accessibilityRole="header">Session order</Subtitle>
              <Detail>
                {state.storage.catalog.length} exercises available offline
              </Detail>
            </Card>
          ) : (
            <>
              <Subtitle accessibilityRole="header">Saved routines</Subtitle>
              {state.storage.items.length ? (
                state.storage.items.map((item) => (
                  <SavedPlan
                    key={item.id}
                    item={item}
                    onRename={(value) => rename(item.id, value)}
                  />
                ))
              ) : (
                <Card>
                  <Subtitle>No routines yet</Subtitle>
                  <Detail>
                    Choose New routine to begin planning your first workout.
                  </Detail>
                </Card>
              )}
            </>
          )}
        </Content>
      </ScrollView>
    </Screen>
  )
}
