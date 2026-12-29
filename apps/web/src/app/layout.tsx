import { palettes, type Palette } from "@remain/ui/tokens"
import React from "react"
import type { ReactNode } from "react"
import "@/app/globals.css"
import { NativeStyleRegistry } from "@/app/native-style-registry"

export const metadata = { title: "Remain spike", description: "A life in progress." }

// Emit both palettes in the server HTML so the browser can pick one before React runs.
function variables(colors: Palette) {
  return Object.entries(colors)
    .map(([key, value]) => `--remain-${key}:${value};`)
    .join("")
}
const themeCss = `:root{${variables(palettes.light)}}@media (prefers-color-scheme: dark){:root{${variables(palettes.dark)}}}`

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style>{themeCss}</style>
      </head>
      <body style={{ margin: 0 }}>
        <NativeStyleRegistry>{children}</NativeStyleRegistry>
      </body>
    </html>
  )
}
