import { createContext, useContext } from "react"
import type { ReactNode } from "react"
import { Platform, Pressable, Text, View, useColorScheme } from "react-native"
import styled from "@emotion/native"

const palettes = {
  training: {
    surface: "#000000",
    card: "#171719",
    text: "#F6F4EF",
    muted: "#B9B7BC",
    border: "#171719",
    accent: "#A579FF",
    onAccent: "#1A0B36"
  },
  light: {
    surface: "#f8f6ef",
    card: "#ffffff",
    text: "#263a32",
    muted: "#54665d",
    border: "#d5ded4",
    accent: "#365e4a",
    onAccent: "#ffffff"
  },
  dark: {
    surface: "#18231e",
    card: "#25332b",
    text: "#f1f4ed",
    muted: "#c2d0c4",
    border: "#526559",
    accent: "#b3d6b9",
    onAccent: "#18231e"
  }
}

const webTokens = Object.fromEntries(
  Object.keys(palettes.light).map((key) => [key, `var(--remain-${key})`])
) as typeof palettes.light

const TokensContext = createContext(palettes.light)

export function ThemeProvider({
  children,
  theme
}: {
  children: ReactNode
  theme?: "training"
}) {
  const scheme = useColorScheme()
  const tokens = theme
    ? palettes[theme]
    : Platform.OS === "web"
      ? webTokens
      : palettes[scheme === "dark" ? "dark" : "light"]
  return <TokensContext.Provider value={tokens}>{children}</TokensContext.Provider>
}

export function useTokens() {
  return useContext(TokensContext)
}

const Panel = styled(View)({ borderRadius: 18, borderWidth: 1, padding: 20, gap: 10 })

export function Card({ children }: { children: ReactNode }) {
  const t = useTokens()
  return (
    <Panel style={{ backgroundColor: t.card, borderColor: t.border }}>{children}</Panel>
  )
}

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
        borderRadius: 12,
        paddingHorizontal: 18,
        backgroundColor: t.accent,
        opacity: disabled ? 0.5 : pressed ? 0.8 : 1
      })}
    >
      <Text style={{ color: t.onAccent, fontWeight: "700", fontSize: 16 }}>
        {title}
      </Text>
    </Pressable>
  )
}

export function Label({
  children,
  muted = false,
  heading = false
}: {
  children: ReactNode
  muted?: boolean
  heading?: boolean
}) {
  const t = useTokens()
  return (
    <Text
      accessibilityRole={heading ? "header" : undefined}
      style={{
        color: muted ? t.muted : t.text,
        fontSize: heading ? 24 : 16,
        lineHeight: heading ? 31 : 24,
        fontWeight: heading ? "700" : "400"
      }}
    >
      {children}
    </Text>
  )
}
