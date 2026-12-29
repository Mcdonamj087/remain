# DEV01 · Live mobile development

**Status** — Ready for QA

[Setup and restart steps](../../../docs/MOBILE_DEVELOPMENT.md)

## Developer evidence

Both Debug apps loaded from Metro on 127.0.0.1. A temporary heading edit and its reversal appeared on both simulators without a rebuild. Mobile TypeScript, lint, formatting and 23 mobile, data and domain tests passed. The physical phone LAN workflow was not tested.

## Manual QA

- [ ] Open both apps and save a visible text change in Training.tsx. Confirm both update.
- [ ] Undo the change and save. Confirm both revert.
- [ ] Confirm the standalone RemainQA scheme still works offline when needed.

## PR title

Enable local Fast Refresh for iOS and Android

## PR summary

- Add a local Metro command and fix Expo file watching and localhost binding.
- Verify live edits on both simulators and document the Debug workflow. Physical iPhone live updates remain untested.
