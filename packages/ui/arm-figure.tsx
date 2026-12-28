import { Animated, StyleSheet, View } from "react-native"
import { useTokens } from "@remain/ui"

// Original schematic for the feasibility spike. The elbow is the pivot.
export function ArmFigure({
  angle
}: {
  angle: string | Animated.AnimatedInterpolation<string>
}) {
  const t = useTokens()
  return (
    <View style={styles.frame} aria-hidden>
      <View style={[styles.head, { backgroundColor: t.muted }]} />
      <View style={[styles.torso, { backgroundColor: t.muted }]} />
      <View style={[styles.upperArm, { backgroundColor: t.accent }]} />
      <Animated.View style={[styles.pivot, { transform: [{ rotate: angle }] }]}>
        <View style={[styles.forearm, { backgroundColor: t.accent }]} />
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  frame: { width: 120, height: 154, alignSelf: "center" },
  head: {
    position: "absolute",
    left: 26,
    top: 10,
    width: 26,
    height: 26,
    borderRadius: 13
  },
  torso: {
    position: "absolute",
    left: 23,
    top: 41,
    width: 32,
    height: 96,
    borderRadius: 13
  },
  upperArm: {
    position: "absolute",
    left: 54,
    top: 41,
    width: 12,
    height: 55,
    borderRadius: 6
  },
  pivot: { position: "absolute", left: 9, top: 39, width: 102, height: 102 },
  forearm: {
    position: "absolute",
    left: 45,
    top: 45,
    width: 12,
    height: 52,
    borderRadius: 6
  }
})
