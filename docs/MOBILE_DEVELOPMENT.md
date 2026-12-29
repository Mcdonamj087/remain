# Live mobile development on a Mac

Use **Debug** for editing. **RemainQA** and **Release** bundle a snapshot of the code for offline testing. They do not listen for saves. Expo Go is incompatible with this workspace.

## Daily workflow

The iPhone 17 simulator and Android Medium Phone emulator on this Mac already have Debug installed. Each keeps its own app data.

1. From the repository root start Metro in a terminal. Leave it running. Skip this if it is already running.

   ```sh
   pnpm mobile:dev
   ```

2. Open Simulator with `open -a Simulator`. Choose **File → Open Simulator → iOS 26.5 → iPhone 17** if needed. Open **Remain Spike**.
3. In Android Studio open **Tools → Device Manager** and press the play button next to **Medium Phone API 37.0**. In a second terminal run the following after Android boots, then open **Remain Spike**.

   ```sh
   ~/Library/Android/sdk/platform-tools/adb -e reverse tcp:8081 tcp:8081
   ```

4. Put both windows beside VS Code. In each app choose **New routine → Add exercises**. Edit `apps/mobile/ExercisePicker.tsx` or `packages/ui/tokens.ts` and save with **⌘S**. Fast Refresh updates the visible UI. Some edits reset component state.
5. Stop Metro with **Control-C** in its terminal. If started by an agent, ask it to stop Metro or identify the listener with `lsof -nP -iTCP:8081 -sTCP:LISTEN` before stopping that process.

## Rebuild only when needed

Build again for native code, native dependencies, native configuration, or after replacing Debug with an offline build. Keep Metro running separately.

- **iOS** — Open `apps/mobile/ios/RemainSpike.xcworkspace`, select **RemainSpike** and the simulated iPhone. In **Product → Scheme → Edit Scheme → Run → Info** use **Debug**, then press **⌘R**. After reinstalling dependencies run `(cd apps/mobile/ios && pod install --deployment)` before building.
- **Android** — With one emulator running and JDK 21 configured, run `apps/mobile/android/gradlew -p apps/mobile/android :app:installDebug` from the repository root. Repeat the reverse command above and launch the app. On this Mac set `export JAVA_HOME="$HOME/Library/Java/JavaVirtualMachines/jbr-21.0.11/Contents/Home"` in that terminal if needed.
- **Physical iPhone** — Localhost on the phone points to the phone itself. For live updates on a trusted private Wi-Fi network, stop local Metro first, run `pnpm mobile` to serve on the LAN and use RemainSpike Debug with your phone selected in Xcode. Allow local network access if prompted. Stop the LAN server when done. For standalone testing follow the [iPhone guide](IPHONE_TESTING.md).

## If saves stop appearing

- Check `curl http://127.0.0.1:8081/status` returns `packager-status:running`. Keep only one Metro instance running.
- In the iOS simulator press **⌘D** or on Android run `~/Library/Android/sdk/platform-tools/adb -e shell input keyevent 82`. If the native developer menu offers **Enable Fast Refresh**, select it. Otherwise try **Reload**. The in-app Developer menu manages sample data separately.
- If Android cannot connect, repeat the reverse command after restarting the emulator. If only one platform fails, confirm that it has Debug installed.
- If Metro reports `eventsQueue is not iterable`, run `pnpm install --frozen-lockfile` from the repository root to apply the checked-in compatibility patch. Restart Metro.
