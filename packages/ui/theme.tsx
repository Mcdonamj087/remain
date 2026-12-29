import { createContext, useContext } from "react"
import type { ReactNode } from "react"
import { Platform, useColorScheme } from "react-native"
import { palettes, type Palette } from "@remain/ui/tokens"

const webTokens = Object.fromEntries(
  Object.keys(palettes.light).map((key) => [key, `var(--remain-${key})`])
) as Palette

const TokensContext = createContext<Palette>(palettes.light)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const scheme = useColorScheme()
  // CSS resolves web colors before hydration. Native apps subscribe to appearance changes.
  const tokens =
    Platform.OS === "web" ? webTokens : palettes[scheme === "dark" ? "dark" : "light"]
  return <TokensContext.Provider value={tokens}>{children}</TokensContext.Provider>
}
export function useTokens() {
  return useContext(TokensContext)
}
