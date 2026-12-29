import { useTokens } from "@remain/ui/theme"
import { fontSize, layout } from "@remain/ui/tokens"
import { Pressable, Text } from "react-native"

export function Button({
  title,
  onPress,
  disabled = false
}: {
  title: string
  onPress: () => void
  disabled?: boolean
}) {
  const t = useTokens()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 48,
        justifyContent: "center",
        alignItems: "center",
        ...layout.button,
        backgroundColor: t.accent,
        opacity: disabled ? 0.5 : pressed ? 0.8 : 1
      })}
    >
      <Text style={{ color: t.onAccent, fontWeight: "700", fontSize: fontSize.body }}>
        {title}
      </Text>
    </Pressable>
  )
}
