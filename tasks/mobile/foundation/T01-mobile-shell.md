# T01 · Mobile shell

**Status** — Done

**Depends on** — Spike

[Queue](../../README.md) · [Training design and acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Developer scope

Inventory spike UI, isolate validation entry, implement typed mobile routes, theme, native back and safe-area shell. Cold launch opens a usable empty Routines screen without a theme flash.

## Developer evidence

- [x] Built and installed Release on the iPhone 17 simulator and Android emulator on 28 December 2026. Inspected both empty states and exercised New routine → Android Back → Routines. The APK passed the packaged permission and backup checks. Android used Java 21 and the emulator-only signing flag `-PremainTestSigning=true`.
- [x] Verified all task links. Manual QA results are recorded below.

- [x] Isolated the spike and reused shared Card, Button and ThemeProvider. Added typed list and builder entry routes with dark launch surfaces, scrolling and native insets.
- [x] Ran pnpm typecheck, pnpm lint and pnpm test. The existing suites cover domain, storage and bundling. The screen flow needs device testing.
- [x] Proposed routines_viewed and new_routine_opened events. No data collection, database access or new packages in this task.

## What to test

This is a navigation and layout check. The installed app is still called **Remain Spike**. Existing validation routines stay in their database. This screen intentionally starts empty. Exercise selection belongs to T04, routine editing to T05 and saving to T07. Typography uses system fonts pending asset review. The [Figma reference](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=42-146) shows a populated list. Compare the header, spacing and colors.

## Open the test build

1. On the Mac, use Command-Space to open Simulator. Choose iPhone 17 if prompted. On Android, open Android Studio → Device Manager and press the triangle beside your virtual phone if it is stopped.
2. Find **Remain Spike** on the iPhone Home Screen or swipe up on Android to find it in the app drawer. Click to tap. These builds run without Metro, a QR code or an Expo login.
3. To close the iPhone app, drag up from the bottom edge, pause, then swipe the app card up. On Android open Settings → Apps → Remain Spike → Force stop. Open the app again to test a cold start.
4. If you see the previous validation screen or a development server prompt, record the device and screen below. Keep the app installed so we can diagnose it.

## Install on your physical iPhone

Follow the [physical iPhone testing guide](../../../docs/IPHONE_TESTING.md) for signing, Release builds, installation and renewal. If you see **Untrusted Developer**, [verify your signing identity](../../../docs/IPHONE_TESTING.md#trust-your-developer-account). Return here to record your results.

## Manual QA

Change each passing box to `[x]` in this file. Use synthetic data only. Leave unavailable checks empty and record why.

### Physical iPhone 15 Pro

- [x] Launch from the Home Screen while disconnected from the Mac. Check that the heading sits below the black pill at the top and controls stay clear of the swipe-up area at the bottom. [Screen areas to check](../../../docs/IPHONE_TESTING.md#screen-areas-to-check)
- [x] Tap New routine → Back to routines twice. Check that each tap opens one screen.
- [x] Verify the app works offline on your iPhone.
  1. Open **Remain Spike** once while online. Swipe up from the bottom, pause, then swipe the app card up to close it.
  2. Disconnect your iPhone from your Mac. Turn on Airplane Mode and turn off Wi-Fi.
  3. Reopen **Remain Spike**. Tap **New routine**, then **Back to routines**.
  4. Check this box if both screens opened without a connection error or a prompt to connect to your Mac.
  5. Restore your previous Airplane Mode and Wi-Fi settings.
- [x] In Settings → Display & Brightness, choose **Light**. Close Remain Spike from the app switcher and reopen it. Repeat with **Dark**. Both times, the app should stay dark from launch through the Routines screen, with no white flash. Restore your preferred appearance.
- [x] Leave Routines open. Go to Settings → Display & Brightness → Text Size. Move the slider to the largest size. Switch back to Remain Spike without closing it. Confirm the heading, button and card text grow immediately.
- [x] Go to Settings → Accessibility → Display & Text Size → Larger Text. Enable Larger Accessibility Sizes and move the slider to the right. Return to the app. Check that you can scroll to read all text, open New routine and return. Restore your original settings and confirm the text shrinks again.
- [x] With VoiceOver enabled, verify headings, button names and focus order. Restore your settings.
- [x] Record iOS version, observations and any failures under QA notes.

### iPhone 17 simulator

- [x] Open Remain Spike. The first screen says Training, Routines, Saved routines and No routines yet. The header clears the camera area.
- [x] Tap New routine. New routine and Session order appear. Tap Back to routines. The empty list returns.
- [x] Tap **New routine**, then **Back to routines**. Do this twice and check for duplicate screens, frozen buttons or unexpected exits.
- [x] In Settings → Display & Brightness choose Light. Close and reopen the app. The launch and list remain dark without a white flash. Repeat in Dark.
- [x] Increase Text Size in Display & Brightness. The title and button can wrap, scroll and remain legible. Restore your preference.

### Android emulator

- [x] Open the app. The list and New routine action clear the system bars and display cutout.
- [x] Enter New routine. Use the Android Back gesture or triangle. The list returns. Back at the list lets Android leave the app.
- [x] Return, enter New routine again and use the on-screen Back to routines control.
- [x] Force stop, switch system appearance and relaunch. No light flash or request for a development server.

### Cross-device checks

- [x] On each remaining test device, turn off networking, close and reopen **Remain Spike**, then tap **New routine** and **Back to routines**. Confirm the list returns without a connection error. Restore connectivity.
- [x] With large text and landscape orientation, controls remain reachable without truncation or overlap.
- [x] With available VoiceOver or TalkBack support, verify the screen heading and both buttons are announced clearly. Record any physical-device checks still needed.

## QA notes

Dynamic Type regression — The original build kept stale text measurements until relaunch. Verified in the updated iPhone 17 simulator Release build that text changes while running and the Routines heading fits at the largest accessibility size. Physical-device retest passed.

| Device and OS | Step | Expected | Actual | Retest |
| --- | --- | --- | --- | --- |
| iPhone 15 Pro, iOS 27.2.1 | Change Text Size while running | Text resizes on return | Originally required a relaunch | Passed |

- [x] User accepted T01.

## PR summary

### feat(mobile): launch Training with an accessible Routines screen

The mobile app now opens to an empty Routines list. Users can open New routine and return using the on-screen control or Android Back. The original validation app remains available through a separate entry point.

- Apply the Night Relay dark palette from launch and keep controls clear of system bars and cutouts.
- Refresh text when iOS Dynamic Type changes and let controls wrap and scroll at larger sizes.
- Organize the Training backlog into 16 Markdown tasks with acceptance criteria, QA checklists and a physical iPhone testing guide.

**Validation** — TypeScript, lint, existing automated tests and Android APK permission and backup checks passed. Manual QA covered the iPhone 15 Pro, iPhone 17 simulator and Android emulator, including offline launch, back navigation, system appearance, large text and screen reader behavior.

**Scope** — New routine opens the builder entry screen. Exercise selection, editing and saving are scheduled for T04–T07. This change uses system fonts and adds no dependencies or database writes.
