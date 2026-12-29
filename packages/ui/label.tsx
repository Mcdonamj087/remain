import type { ReactNode } from "react"
import { Text } from "react-native"
import { useTokens } from "@remain/ui/theme"
import { fontSize } from "@remain/ui/tokens"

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
        fontSize: heading ? 24 : fontSize.body,
        lineHeight: heading ? 31 : 24,
        fontWeight: heading ? "700" : "400"
      }}
    >
      {children}
    </Text>
  )
}
