import { useEffect, useState } from "react"
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions
} from "react-native"
import {
  Button,
  Card,
  Label,
  SearchField,
  fontSize,
  radius,
  space,
  useTokens
} from "@remain/ui"
import type { Exercise } from "@remain/domain/catalog"
import {
  canDisplayExercises,
  searchExercises,
  toggleExercise
} from "@remain/domain/picker"

type Library =
  { status: "loading" | "error" } | { status: "ready"; exercises: Exercise[] }
type Props = {
  beforeLoad?: () => Promise<void>
  listExercises: () => Promise<Exercise[]>
  onCancel: () => void
  onConfirm: (selection: Exercise[]) => void
}

export function ExercisePicker({
  beforeLoad,
  listExercises,
  onCancel,
  onConfirm
}: Props) {
  const colors = useTokens()
  const { fontScale, height } = useWindowDimensions()
  const [query, setQuery] = useState("")
  // Keep a private selection until confirmation. Leaving the picker discards it.
  const [selection, setSelection] = useState<Exercise[]>([])
  const [library, setLibrary] = useState<Library>({ status: "loading" })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let current = true
    async function load() {
      try {
        await beforeLoad?.()
        const exercises = await listExercises()
        if (!canDisplayExercises(exercises)) throw new Error("Invalid library")
        if (current) setLibrary({ status: "ready", exercises })
      } catch {
        if (current) setLibrary({ status: "error" })
      }
    }
    void load()
    return () => {
      current = false
    }
  }, [attempt, listExercises, beforeLoad])
  const results =
    library.status === "ready" ? searchExercises(library.exercises, query) : []
  const count = selection.length
  const action =
    count === 0 ? "Add exercises" : `Add ${count} exercise${count === 1 ? "" : "s"}`
  const confirm = library.status === "ready" && (
    <View
      style={{
        borderTopWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: space[20],
        paddingVertical: space[8]
      }}
    >
      <Button disabled={!count} title={action} onPress={() => onConfirm(selection)} />
    </View>
  )
  // On compact displays keep actions in the scroll flow so enlarged text cannot trap the results.
  const compact = height < 540 || fontScale > 1.4
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: space[8]
        }}
      >
        <Pressable
          accessibilityLabel="Cancel exercise selection"
          accessibilityRole="button"
          onPress={onCancel}
          style={{
            minWidth: 48,
            minHeight: 48,
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Text style={{ color: colors.accent, fontSize: 24 }}>×</Text>
        </Pressable>
        <Text
          style={{
            color: colors.muted,
            fontSize: fontSize.label,
            fontWeight: "700",
            marginRight: space[12],
            flexShrink: 1
          }}
        >
          Exercise library
        </Text>
      </View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ padding: space[20], gap: space[16] }}
      >
        <Text
          accessibilityRole="header"
          style={{
            color: colors.text,
            fontSize: fontSize.cardTitle,
            fontWeight: "800",
            letterSpacing: -1
          }}
        >
          Exercise library
        </Text>
        {library.status === "loading" ? (
          <View style={{ gap: space[12] }}>
            <ActivityIndicator color={colors.accent} />
            <Label>Loading exercises…</Label>
          </View>
        ) : library.status === "error" ? (
          <Card>
            <Text
              accessibilityRole="alert"
              style={{
                color: colors.text,
                fontSize: fontSize.sectionTitle,
                fontWeight: "700"
              }}
            >
              Exercise library unavailable
            </Text>
            <Label muted>
              Couldn’t read the exercises on this device. Your routine changes are still
              here.
            </Label>
            <Button
              title="Try again"
              onPress={() => {
                setLibrary({ status: "loading" })
                setAttempt((n) => n + 1)
              }}
            />
          </Card>
        ) : (
          <>
            <SearchField
              placeholder="Search exercises"
              value={query}
              onChange={setQuery}
            />
            {results.length === 0 ? (
              <Card>
                <Label heading>No exercises found</Label>
                <Label muted>Try another name or clear your search.</Label>
              </Card>
            ) : (
              <View style={{ gap: space[8] }}>
                {results.map((item) => {
                  const checked = selection.some((exercise) => exercise.id === item.id)
                  const detail = [
                    item.muscles[0],
                    item.equipmentOptions.join(" or ")
                  ].join(" · ")
                  return (
                    <Pressable
                      key={item.id}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked }}
                      accessibilityLabel={`${item.name}, ${detail}`}
                      onPress={() =>
                        setSelection((previous) => toggleExercise(previous, item))
                      }
                      style={({ pressed }) => ({
                        flexDirection: "row",
                        alignItems: "center",
                        minHeight: 68,
                        borderRadius: radius[14],
                        backgroundColor:
                          checked || pressed ? colors.selected : colors.card,
                        gap: 11,
                        paddingHorizontal: space[12],
                        paddingVertical: space[8]
                      })}
                    >
                      <View style={{ flex: 1, gap: space[4] }}>
                        <Text
                          style={{
                            color: colors.text,
                            fontWeight: "700",
                            fontSize: fontSize.body
                          }}
                        >
                          {item.name}
                        </Text>
                        <Text style={{ color: colors.muted, fontSize: fontSize.small }}>
                          {detail}
                        </Text>
                      </View>
                      <Text
                        style={{
                          color: checked ? colors.complete : colors.accent,
                          fontSize: 20
                        }}
                      >
                        {checked ? "✓" : "+"}
                      </Text>
                    </Pressable>
                  )
                })}
              </View>
            )}
          </>
        )}
        {compact && confirm}
      </ScrollView>
      {!compact && confirm}
    </KeyboardAvoidingView>
  )
}
