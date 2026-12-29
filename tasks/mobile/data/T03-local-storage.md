# T03 · Local storage

**Status** — Done

**Depends on** — T02 starter catalog

[Queue](../../README.md) · [Training acceptance scenarios](../../../docs/MOBILE_TRAINING.md)

## Goal

Keep the four starter exercises on the phone and preserve any names saved in the original prototype. An older routine has no exercises yet. You can rename it. Exercise selection comes in T04 and creating routines comes in T05.

## Developer evidence

- [x] Upgrade the existing database in one transaction. Update exercises by permanent ID and hide retired entries from new selections. Keep their records for existing plans.
- [x] Cover a fresh install, older names, repeat launches, interrupted writes, full storage, invalid content, retries and refusal of newer versions. Run `node --test packages/data/*.test.ts` from the repository root to repeat the eight SQLite tests with disposable data.
- [x] All 17 mobile, domain and data tests passed, including the signing check. Root and mobile TypeScript and repository ESLint passed. Android Release passed the manifest security check. No new external packages or permissions.
- [x] Release restart checks passed. iPhone 17 simulator on iOS 26.5 retained schema 2, catalog 1, four active exercises and two routines. Android emulator showed two Rename buttons and four offline exercises, with the same exercise count after a cold restart. No existing routine names were changed during developer checks.
- [x] [QA01](../tooling/QA01-developer-menu.md) replaces the temporary app installations. Sample mode persisted across an Android emulator restart.

The failure tests simulate SQLite errors on the Mac. They do not fill a phone or interrupt a real device upgrade. Q7 draft recovery belongs to T07, session and log recovery to T08–T11, and backup and restore verification to T16.

## Install on your iPhone

Follow [QA01 setup](../tooling/QA01-developer-menu.md). Run **RemainQA** with Command-R and choose **Developer menu → Simulate legacy database → Continue**. This replaces sample routines only. No prior routines are required.

## Manual QA

- [x] Turn on Airplane Mode and turn Wi-Fi off. Open Remain Spike. On the first sample launch confirm **Morning strength** and **Evening mobility** each show 0 exercises. Later launches retain edits.
- [x] Tap New routine. Confirm Session order shows **4 exercises available offline**. Tap Back to routines.
- [x] Under Morning strength tap Rename. Try saving spaces only. Confirm an error appears and Cancel preserves the original name. Rename it to T03 test and tap Save name.
- [x] Swipe up and pause, then swipe the app away. Reopen it offline. Confirm the saved name T03 test and the same four exercises under New routine. Restore the old name and your connection settings.
- [x] Increase Text Size and confirm you can still read and reach the controls. Restore your preferred size.
- [x] Choose Developer menu → Switch to normal data. Confirm your original list returns.

If storage fails to open, choose Try again. If asked to update, stop and report the message. Do not uninstall or clear data.

## QA notes

The initial checklist assumed prior prototype data. The developer menu now creates version-1 examples on demand.

Record device, iOS version, skipped steps and any differences here. Leave failed checks blank.

- [x] User accepted T03. Change Status to Done after acceptance.

## PR title

T03 · Add offline Training storage, isolated QA tools and shared app themes

## PR summary

Training now installs four starter exercises on-device and preserves existing routines across upgrades. This PR also adds repeatable offline QA and a shared design system for mobile and web.

### Changes

- Upgrade SQLite to schema v2 in one transaction. Update exercises by stable ID, retain retired records, roll back failed imports and refuse newer schemas or catalogs safely.
- Show saved routines, support renaming legacy plans and display the offline exercise count. Add loading, empty, error and retry states.
- Add the RemainQA Xcode scheme and developer menu. Load, reset or clear isolated samples, simulate a legacy upgrade, inspect record counts and switch back to normal data. Exclude QA tools from production bundles.
- Split shared UI components into separate files. Centralize spacing, typography, radii and 16 color roles. Follow system appearance using Figma’s dark palette and provisional light colors. Render both web palettes before hydration.
- Update architecture, data model, iPhone testing and QA documentation. Add guidance for Figma variable gaps and concise engineering comments.

### Verification

- All 20 automated tests passed, along with TypeScript, ESLint and Prettier.
- Verified signed iOS QA and Android Release builds, Android manifest protections, simulator and emulator restarts, and the Next.js production build and first paint.
- T03 and QA01 manual checklists were accepted. UI01 physical iPhone theme and layout review remains open.

### Scope

No new external dependencies, permissions or network services. Exercise selection and routine creation follow in T04 and T05.
