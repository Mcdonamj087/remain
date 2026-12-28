import React from "react"
import type { ReactNode } from "react"
import "@/app/globals.css"
import { NativeStyleRegistry } from "@/app/native-style-registry"

export const metadata = { title: "Remain spike", description: "A life in progress." }

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <NativeStyleRegistry>{children}</NativeStyleRegistry>
      </body>
    </html>
  )
}
