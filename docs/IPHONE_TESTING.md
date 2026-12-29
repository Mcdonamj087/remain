# Testing Remain on a physical iPhone

Use this guide to install **Remain Spike** from your Mac and test it away from the development server. If the app is already installed and shows **Untrusted Developer**, jump to [Trust your developer account](#trust-your-developer-account).

For live updates while editing, follow [Live mobile development](MOBILE_DEVELOPMENT.md).

## Test with sample routines

Open the workspace, select **RemainQA** and your iPhone, then press **Command-R**. On Routines tap **Developer menu → Load sample routines**. Keep the QA configuration for offline use. Switch to normal data in the menu when finished. To test without developer controls, use RemainSpike with Release. See the [developer menu checklist](../tasks/mobile/tooling/QA01-developer-menu.md).

## Screen areas to check

- **Dynamic Island** — The black pill-shaped area at the top center of the iPhone 15 Pro screen. It can expand to show activities such as a running timer.
- **Home indicator** — The thin horizontal bar at the bottom center where you swipe up to go Home. It may fade from view.

The background can extend behind both areas. Check that headings and controls stay clear of the top cutout and that you can tap the lowest button without triggering the Home gesture.

## Connect the phone

1. Unlock the iPhone, connect it to your Mac with a data cable and accept **Trust This Computer** if prompted on your own Mac.
2. In Terminal, from the repository root, open the Xcode workspace.

   ```sh
   open apps/mobile/ios/RemainSpike.xcworkspace
   ```

3. In the Xcode toolbar, select the **RemainSpike** scheme and your physical iPhone as the run destination. If it is missing, check **Window → Devices and Simulators** and wait for pairing to finish.
4. If Xcode requests Developer Mode, open **Settings → Privacy & Security → Developer Mode** on the phone. Enable it, restart and confirm when prompted. This setting may appear only after pairing. [Apple Developer Mode guide](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device/)

## iPhone missing from the destination list

If both schemes only show **Any iOS Device**, check the connection first. That entry is a generic build destination.

1. Unlock the Mac and iPhone. Connect the phone directly to the Mac with a USB-C data cable. Approve **Allow accessory to connect** on the Mac and **Trust This Computer** on the phone if prompted.
2. Look in **Finder → Locations**. If the phone is missing, try another USB port and a known data cable. Charging alone does not confirm a data connection.
3. Open **Xcode → Window → Devices and Simulators → Devices**. Select the phone and wait for pairing or preparation to finish. If a warning remains, record its exact text without device identifiers.
4. Return to the workspace and select **RemainQA** and the named iPhone in the toolbar. Leave signing settings unchanged.

## Configure signing

1. In Xcode, open **Settings → Accounts** and add your Apple Account if necessary.
2. This Mac already has a local signing file. On another Mac, create `apps/mobile/ios/Signing.local.xcconfig` in your editor with one line, `DEVELOPMENT_TEAM = YOUR_TEAM_ID`. Substitute your own ten-character Apple team identifier. Keep the file local. Never put certificates, passwords or private keys in it.
3. Open the workspace. Xcode reads the optional local file through the shared Signing.xcconfig for both Debug and Release. Leave the target team selector alone during routine builds. Selecting a team there can write a higher-priority override into the tracked project.
4. For first-time setup, if Xcode needs to create a profile, use **RemainSpike → Targets → RemainSpike → Signing & Capabilities** with automatic signing. If necessary, select your team once, copy its ID from the added DEVELOPMENT_TEAM line into the local file, then remove the explicit target values as described below. Keep the same bundle identifier for upgrades. [Apple configuration files](https://developer.apple.com/documentation/xcode/adding-a-build-configuration-file-to-your-project)

## Install a standalone Release build

1. Click the Xcode window. **Product** is in the macOS menu bar at the very top of the display, between **Editor** and **Debug**.
2. Select **Product → Scheme → Edit Scheme…** or press **Command + Shift + comma**.
3. Select **Run** in the sidebar, then **Info**. Note the current **Build Configuration**, choose **Release**, and click **Close**. Keep your physical phone selected.
4. With the phone unlocked, press **⌘R** to build, sign, install and launch. Follow any recognized signing prompts. If the phone blocks launch, complete the trust steps below and press **⌘R** again.
5. Once the app opens, press **⌘.** in Xcode to stop it. Disconnect the cable and launch **Remain Spike** from the Home Screen.
6. Restore the previous Run configuration for normal development. This does not change the installed build. Before committing, review Xcode changes in `project.pbxproj` and `RemainSpike.xcscheme` for personal signing settings and temporary scheme changes.

## Verify local signing

Run these from the repository root.

```sh
git check-ignore -v apps/mobile/ios/Signing.local.xcconfig
pnpm --filter @remain/mobile test
```

The first command should show the ignore rule. The signing test checks shared files without displaying the ID. If it fails, close the workspace and remove only the explicit personal DEVELOPMENT_TEAM or DevelopmentTeam assignments from the shared files. Retain the Signing.xcconfig references. Reopen the workspace and build again. Avoid staging the local override even if using force-add. Changing the shared Run scheme to Release is a separate change.

## Trust your developer account

1. Keep the iPhone online for verification. Dismiss the **Untrusted Developer** alert.
2. On the phone, open **Settings → General → VPN & Device Management**.
3. Under **Developer App**, select the identity that matches the Apple Account you used in Xcode. If you cannot identify it, check the signing team in Xcode before proceeding.
4. Tap **Trust** for your own identity and confirm. If iOS offers **Allow & Restart**, follow the prompts and complete verification after restarting.
5. Reopen **Remain Spike**. If the developer entry is missing, verify that Xcode installed the app on the physical phone and that signing succeeded. If verification fails, reconnect to the internet and retry.

Developer Mode allows locally built apps to run. Certificate trust verifies the signing identity. Apple also documents the restart prompt for manually installed enterprise apps. [Apple trust guidance](https://support.apple.com/en-us/118254)

## Repeat testing and troubleshooting

### Remain Spike opens with errors after pressing ⌘R

The shared Xcode scheme defaults to **Debug**. Pressing ⌘R in Debug replaces the standalone app on the phone with a build that needs a reachable Metro server. If you see a missing bundle or development server error, choose **Product → Scheme → Edit Scheme… → Run → Info → Release** and press **⌘R** again. After the app opens, stop Xcode with **⌘.** and reopen Remain Spike from the Home Screen. Switching the scheme back to Debug only affects the next run.

If errors persist, capture the first error message and the action that triggered it. Leave the app installed to preserve its data.

### Expo Go says the project is incompatible

Remain currently uses Expo SDK 54. Expo Go for SDK 58 cannot run this project. On a physical iPhone, open **Remain Spike** from the Home Screen. If it is missing, expired or needs updated code, follow [Install a standalone Release build](#install-a-standalone-release-build). The installed build contains the code from its last Xcode build. Scanning a Metro QR code in Expo Go opens a different runtime. [Expo SDK compatibility](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/)

If Metro reports a missing `assets/images` directory, capture the exact requested asset URL if it happens again. The current app configuration and iOS bundle have no reference to this path. Creating an empty directory cannot resolve an SDK mismatch.

### Testing without Metro

Metro is the development server that can deliver the app’s JavaScript from your Mac to your phone during development. The Release build includes that code on the phone. For the offline test, leave your Mac disconnected and use the app on your phone.

- **Offline check** — After the first successful launch, swipe up from the bottom, pause and swipe the app card away. Disconnect your iPhone from the Mac. Enable Airplane Mode, turn off Wi-Fi and reopen **Remain Spike**. Tap **New routine**, then **Back to routines**. Confirm the list returns without a connection error or a prompt to connect to your Mac. Restore your previous network settings.
- **Development server prompt** — Check **Run → Info → Build Configuration** and reinstall the Release build on the phone.
- **App stops opening after a week** — Free Personal Team provisioning profiles expire after seven days. Reconnect the phone and run the Release build again with the same team and bundle identifier. Keep the existing app installed to preserve local records. [Apple account limits](https://developer.apple.com/help/account/basics/about-your-developer-account/)
- **Record results** — Find the current checklist in the [task index](../tasks/README.md). Record the device, iOS version, build, steps and observed behavior. Use synthetic test records and redact account details from screenshots.
