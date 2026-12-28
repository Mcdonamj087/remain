"use client"
import React, { useRef } from "react"
import type { ReactNode } from "react"
import { useServerInsertedHTML } from "next/navigation"
import { StyleSheet } from "react-native"

// React Native Web creates its atomic rules during render. Emit them with the
// server response so layout does not depend on client-side hydration.
const webStyleSheet = StyleSheet as typeof StyleSheet & {
  getSheet(): { id: string; textContent: string }
}

export function NativeStyleRegistry({ children }: { children: ReactNode }) {
  const inserted = useRef(false)
  useServerInsertedHTML(() => {
    if (inserted.current) return null
    inserted.current = true
    const sheet = webStyleSheet.getSheet()
    return (
      <style id={sheet.id} dangerouslySetInnerHTML={{ __html: sheet.textContent }} />
    )
  })
  return children
}
