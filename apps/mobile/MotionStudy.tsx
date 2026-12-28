import React, { useCallback, useEffect, useRef, useState } from "react"
import { AccessibilityInfo, Animated, Easing, View } from "react-native"
import { Button, Card, Label } from "@remain/ui"
import { ArmFigure } from "@remain/ui/arm-figure"

type Playback = "lowered" | "raised" | "playing" | "paused"

export function MotionStudy() {
  const [position] = useState(() => new Animated.Value(0))
  const current = useRef(0)
  const revision = useRef(0)
  const [reduced, setReduced] = useState(true)
  const [state, setState] = useState<Playback>("lowered")

  const showStill = useCallback(
    (step: 0 | 1) => {
      revision.current += 1
      position.setValue(step)
      current.current = step
      setState(step === 0 ? "lowered" : "raised")
    },
    [position]
  )

  useEffect(() => {
    function updateReducedMotion(enabled: boolean) {
      setReduced(enabled)
      if (enabled) showStill(0)
    }
    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      updateReducedMotion
    )
    let active = true
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) updateReducedMotion(enabled)
      })
      .catch(() => {})
    return () => {
      active = false
      revision.current += 1
      subscription.remove()
      position.stopAnimation()
    }
  }, [position, showStill])

  function play() {
    if (reduced) return
    if (current.current >= 1) showStill(0)
    setState("playing")
    Animated.timing(position, {
      toValue: 1,
      duration: Math.max(1, Math.round(1800 * (1 - current.current))),
      easing: Easing.linear,
      useNativeDriver: true,
      isInteraction: false
    }).start(({ finished }) => {
      if (!finished) return
      current.current = 1
      setState("raised")
    })
  }

  function pause() {
    const request = ++revision.current
    position.stopAnimation((value) => {
      if (request !== revision.current) return
      current.current = value
      setState("paused")
    })
  }

  const status = {
    lowered: "Forearm lowered.",
    raised: "Forearm raised.",
    playing: "Forearm lifting.",
    paused: "Animation paused."
  }

  return (
    <Card>
      <Label heading>Elbow bend study</Label>
      <Label muted>Movement illustration for review.</Label>
      <ArmFigure
        angle={position.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", "-135deg"]
        })}
      />
      <Label>{status[state]}</Label>
      {reduced ? (
        <Label muted>Reduced motion. Choose a still position.</Label>
      ) : (
        <Button
          title={
            { playing: "Pause", paused: "Resume", raised: "Replay", lowered: "Play" }[
              state
            ]
          }
          onPress={state === "playing" ? pause : play}
        />
      )}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <Button title="Lowered position" onPress={() => showStill(0)} />
        <Button title="Raised position" onPress={() => showStill(1)} />
      </View>
    </Card>
  )
}
