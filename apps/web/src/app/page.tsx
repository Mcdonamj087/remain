"use client"
import React, { useState } from "react"
import { View } from "react-native"
import { Button, Card, Label, ThemeProvider, useTokens } from "@remain/ui"
import { ArmFigure } from "@remain/ui/arm-figure"
export default function Home() {
  return (
    <ThemeProvider>
      <HomeContent />
    </ThemeProvider>
  )
}
function HomeContent() {
  const t = useTokens()
  const [page, setPage] = useState<"today" | "motion">("today")
  return (
    <main style={{ minHeight: "100vh", backgroundColor: t.surface, padding: 24 }}>
      <View style={{ width: "100%", maxWidth: 640, alignSelf: "center", gap: 18 }}>
        <Label heading>Remain</Label>
        <Label muted>A life in progress.</Label>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          <Button title="Today" onPress={() => setPage("today")} />
          <Button title="Motion study" onPress={() => setPage("motion")} />
        </View>
        {page === "today" ? (
          <Card>
            <Label heading>What fits today?</Label>
            <Label muted>A small action is available whenever you return.</Label>
            <Label>Routines saved on a mobile device stay on that device.</Label>
          </Card>
        ) : (
          <Card>
            <Label heading>Elbow bend study</Label>
            <Label muted>Movement illustration for review.</Label>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
              <View>
                <ArmFigure angle="0deg" />
                <Label>Forearm lowered</Label>
              </View>
              <View>
                <ArmFigure angle="-135deg" />
                <Label>Forearm raised</Label>
              </View>
            </View>
          </Card>
        )}
      </View>
    </main>
  )
}
