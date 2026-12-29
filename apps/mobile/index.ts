import { registerRootComponent } from "expo"
import App from "@/Training"

// Metro removes this branch when bundling a production app.
if (__DEV__) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- synchronous conditional registration before native startup
  require("@/validation/qa-entry")
} else {
  registerRootComponent(App)
}
