# T04 · Exercise picker

**Status** — Ready for QA

**Depends on** — T01, T02 and T03

[Queue](../../README.md) · [Training scope and Figma frames](../../../docs/MOBILE_TRAINING.md)

## What you can try

Search four offline exercises from New routine. Pick more than one across searches, then confirm to preview the session order. The preview lasts while you are in New routine. Creating and reopening routines belongs to [T05](../routines/T05-list-and-builder.md). No existing routines are changed.

## Developer evidence

- [x] Search by normalized name or alias, toggle by ID, retain selection across filters, append in tap order and cancel independently of the preview. Show loading, no results, unavailable and retry states.
- [x] TypeScript, ESLint, formatting and 23 tests including web first paint passed. Invalid catalog import rolls back in SQLite tests. The release content check correctly rejects all four drafts pending reviewed guidance and media.
- [x] Signed iPhone QA and simulator builds passed. Android test APK passed permission checks. Verified the picker is present and the QA simulation is absent in both production exports. No new dependencies, network requests or permissions.
- [x] Android emulator verified mixed-case RDL, two selected across queries, empty results, clear, confirmation order, hardware Back and retry. Fixed system bar overlap and keyboard obstruction found during testing.

[Library](evidence/t04-library.png) · [Filtered selection with keyboard](evidence/t04-selected.png) · [Confirmed order](evidence/t04-confirmed.png) · [Recovery](evidence/t04-retry.png)

## Design and release notes

The [selected state](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=46-424) uses literal 11px row gaps and a 14px radius. Bind the radius to radius/14 and consider space/12 for the gap. The search height is 49px and large action padding is 18px without size variables. The implementation keeps shared button sizing and uses native text symbols for actions. Text, muscles and equipment replace unlicensed thumbnails. Reviewed exercise detail and playback belong to T15.

## Manual QA on your iPhone

1. Connect and unlock your phone. From the repository root run `open apps/mobile/ios/RemainSpike.xcworkspace`. Select **RemainQA** and your phone, then press **Command-R**. See [iPhone setup](../../../docs/IPHONE_TESTING.md) if needed.
2. Once Routines opens, stop in Xcode and reopen Remain Spike. Turn on Airplane Mode and turn Wi-Fi off. You need no saved routines, sample data or Metro.

- [x] Tap **New routine → Add exercises**. Four entries appear with readable names, muscles and equipment. Add exercises is disabled with nothing selected.
- [x] Search **rDl**. Choose Dumbbell Romanian deadlift. Clear the search with the × inside the field and select Goblet squat. Expect **Add 2 exercises**.
- [x] Search **burpee**. Expect No exercises found and the same count. Clear the search. Both rows still show checkmarks. Deselect and reselect Goblet squat to verify the count.
- [x] Tap **Add 2 exercises**. Session order shows deadlift first and squat second. Open Add exercises again, select Push-up and tap the top-left ×. Only the original two should remain.
- [x] Return to Routines. Open **Developer menu → Fail next library read → OK**. Choose **New routine → Add exercises**. Loading should briefly appear, then Exercise library unavailable. Tap **Try again**. All four should return offline. This simulation leaves stored data alone.
- [x] Check light and dark appearance, large text and VoiceOver. Verify row names and checked states, access to Clear search and Cancel, keyboard clearance, and focus after returning. At large sizes scroll to reach the confirmation button.
- [x] Restore your connection, text size and appearance. Note any unexpected behavior below.

For an unexpected error tap Try again. If it persists, cancel and record the steps. Keep the app installed.

## QA notes

Record device, iOS version and observations here.

- [x] User accepted T04. Mark Done after confirmation.

## PR title

T04 · Add offline exercise search and multi-selection

## PR summary

- Search the local catalog by name or alias and preserve selections across filters.
- Preview exercises in tap order, cancel without changing the list and retry failed reads offline.
- Add a QA-only failure simulation and fix Android keyboard clearance.
- All 23 tests passed. Physical iPhone QA is pending. The preview is temporary and exercise media awaits review.
