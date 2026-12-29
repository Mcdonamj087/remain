import { Pressable, Text, TextInput, View } from "react-native"
import { useTokens } from "@remain/ui/theme"
import { fontSize, radius, space } from "@remain/ui/tokens"

export function SearchField({
  value,
  onChange,
  placeholder
}: {
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  const colors = useTokens()
  return (
    <View
      style={{
        backgroundColor: colors.card,
        flexDirection: "row",
        alignItems: "center",
        borderRadius: radius[12],
        paddingLeft: space[16],
        gap: space[8]
      }}
    >
      <View accessible={false} style={{ width: 16, height: 16 }}>
        <View
          style={{
            width: 12,
            height: 12,
            borderWidth: 1.5,
            borderColor: colors.muted,
            borderRadius: 6
          }}
        />
        <View
          style={{
            position: "absolute",
            width: 7,
            height: 1.5,
            left: 9,
            top: 12,
            transform: [{ rotate: "45deg" }],
            backgroundColor: colors.muted
          }}
        />
      </View>
      <TextInput
        accessibilityRole="search"
        accessibilityLabel={placeholder}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        value={value}
        onChangeText={onChange}
        style={{
          flex: 1,
          minHeight: 49,
          fontSize: fontSize.body,
          color: colors.text,
          paddingVertical: space[8]
        }}
      />
      {value.length > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => onChange("")}
          style={{
            minWidth: 48,
            minHeight: 48,
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Text style={{ fontSize: 22, color: colors.accent }}>×</Text>
        </Pressable>
      )}
    </View>
  )
}
