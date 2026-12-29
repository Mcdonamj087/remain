# QA01 · Developer menu

**Status** — Done

[Queue](../../README.md) · [iPhone setup](../../../docs/IPHONE_TESTING.md) · [T03](../data/T03-local-storage.md)

## Run on your iPhone

1. Connect and unlock your iPhone. In Terminal from the repository root run `open apps/mobile/ios/RemainSpike.xcworkspace`.
2. In Xcode’s top toolbar click the current scheme name, select **RemainQA**, and select your iPhone as the destination. You can also use **Product → Scheme → RemainQA**. Leave the Run configuration on **QA**.
3. Press **Command-R**. The installed app is still **Remain Spike**. Once Routines appears you can stop Xcode, disconnect, and reopen the app. No Metro, Expo Go or separate file installation is needed.
4. Tap **Developer menu → Load sample routines**. Finish or cancel any edits before changing modes. Changing modes reloads the screen.

The scheme is shared in Git. If missing, reopen the workspace. After a fresh dependency install run `(cd apps/mobile/ios && pod install --deployment)` from the repository root. For missing SQLite symbols also choose **Product → Clean Build Folder**. Keep signing local as described in the iPhone guide. Never uninstall to fix a database issue.

## What each control does

| Control | Effect |
| --- | --- |
| Load sample routines | Adds any missing examples and opens sample mode. Existing renames survive. |
| Switch to sample data | Opens the sample database as you left it, even if empty. |
| Reset sample data | Replaces sample routines with the two original examples after confirmation. |
| Clear sample data | Removes all sample routines after confirmation. The exercise library remains available. |
| Simulate legacy database | Replaces the sample database with a version 1 example after confirmation. Opening it immediately runs the real upgrade. |
| Switch to normal data | Returns to your regular routines. Edits in normal mode are real. |

The open menu shows the current mode, database schema, routine count and active exercise count. Sample actions target only the separate sample file. The selected mode persists between QA launches. Normal Release always opens normal data.

## Developer evidence

- [x] Both iOS QA builds compiled and the phone signature verified. Launched on iPhone 17 simulator. Android emulator loaded samples, retained sample mode after restart and returned to normal data. APK permission check passed.
- [x] 19 tests passed including fixture operations and Xcode configuration guards. ESLint, formatting and root and mobile TypeScript passed. Both production exports included Training and omitted the menu and sample database strings.
- [x] No new packages, permissions, network requests or telemetry. Proposed local event name is qa_data_mode_changed without record details. No event is sent.

## Your QA checklist

- [x] Note the original normal routine count. Load samples and confirm **Training · Sample data**, **Morning strength** and **Evening mobility**. Check the menu shows schema 2, two routines and four active exercises.
- [x] Rename Morning strength to QA test. Reopen the app offline. Load sample routines again and verify QA test remains.
- [x] Choose Clear sample data and cancel. Verify both routines remain. Repeat and confirm. Verify No routines yet.
- [x] Reset sample data and confirm. Both original names should return.
- [x] Simulate legacy database and confirm. Both names should appear with zero exercises. Reopen the menu and verify schema 2.
- [x] Switch to normal data and verify the original count. Switch back to samples to continue T03.

If a step fails, leave it unchecked and record device, iOS version, steps and actual result below. Avoid personal routine names. Try switching back to normal data after an error.

## QA notes

- [x] User accepted QA01. Mark Done after confirmation.

## PR title

Add an offline developer menu for Training QA

## PR summary

- Add the RemainQA Xcode scheme and separate sample routines from normal data.
- Support loading, clearing, resetting and upgrading samples, with confirmation before destructive changes.
- Passed 19 tests and verified both production exports exclude the menu. Manual QA was accepted.
