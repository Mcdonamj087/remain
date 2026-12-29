import { useTokens } from "@remain/ui/theme"
import { layout } from "@remain/ui/tokens"
import type { ReactNode } from "react"
import { View } from "react-native"

export function Card({ children }: { children: ReactNode }) {
  const t = useTokens()
  return (
    <View
      style={{
        ...layout.card,
        backgroundColor: t.card
      }}
    >
      {children}
    </View>
  )
}
