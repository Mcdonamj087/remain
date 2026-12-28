import styled from "@emotion/native"
import { useEffect, useState } from "react"
import {
  BackHandler,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  useWindowDimensions,
  View
} from "react-native"
import { Button, Card, ThemeProvider } from "@remain/ui"

type TrainingRoute = "routines" | "newRoutine"

const Screen = styled(Platform.OS === "ios" ? SafeAreaView : View)({
  flex: 1,
  backgroundColor: "#000000"
})
const Content = styled(View)({ padding: 20, gap: 20 })
const Heading = styled(Text)({
  fontSize: 44,
  fontWeight: "800",
  letterSpacing: -1,
  color: "#F6F4EF"
})
const Subtitle = styled(Text)({ fontSize: 18, fontWeight: "700", color: "#F6F4EF" })
const Detail = styled(Text)({ fontSize: 16, color: "#B9B7BC" })
const TitleRow = styled(View)({
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12
})

export default function Training() {
  const { fontScale } = useWindowDimensions()
  const [route, setRoute] = useState<TrainingRoute>("routines")
  const building = route === "newRoutine"
  useEffect(() => {
    if (!building) return
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      setRoute("routines")
      return true
    })
    return () => subscription.remove()
  }, [building])
  return (
    <ThemeProvider theme="training">
      <Screen>
        <StatusBar barStyle="light-content" />
        <ScrollView key={route}>
          {/* Refresh native text measurements when Dynamic Type changes in place. */}
          <Content key={fontScale}>
            {building ? (
              <Button title="Back to routines" onPress={() => setRoute("routines")} />
            ) : (
              <Detail>Training</Detail>
            )}
            <TitleRow>
              <Heading accessibilityRole="header" dynamicTypeRamp="largeTitle">
                {building ? "New routine" : "Routines"}
              </Heading>
              {!building && (
                <Button title="New routine" onPress={() => setRoute("newRoutine")} />
              )}
            </TitleRow>
            {building ? (
              <Card>
                <Subtitle accessibilityRole="header">Session order</Subtitle>
                <Detail>
                  Exercise selection and saving are coming in a later build.
                </Detail>
              </Card>
            ) : (
              <>
                <Subtitle accessibilityRole="header">Saved routines</Subtitle>
                <Card>
                  <Subtitle>No routines yet</Subtitle>
                  <Detail>
                    Choose New routine to begin planning your first workout.
                  </Detail>
                </Card>
              </>
            )}
          </Content>
        </ScrollView>
      </Screen>
    </ThemeProvider>
  )
}
