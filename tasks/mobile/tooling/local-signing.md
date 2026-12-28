# iOS · Local signing

**Status** — Ready for QA

[Setup and recovery](../../../docs/IPHONE_TESTING.md#configure-signing)

## Manual QA

- [ ] Open `apps/mobile/validation/signing.test.mts` in VS Code. Confirm the Node imports have no errors. If stale errors remain, run **TypeScript: Restart TS Server** from the Command Palette.

- [ ] Reopen the Xcode workspace and select your iPhone. Leave the Team selector alone.
- [ ] Run the Release build. Confirm Remain Spike opens.
- [ ] Restore the shared Run scheme to Debug and run `pnpm --filter @remain/mobile test` from the repository root. Confirm the signing test passes.

## PR summary

### fix(ios): keep personal signing settings local

Load the developer team from an optional Git-ignored configuration for Debug and Release. Add a regression test and update the iPhone setup guide.

Verified Git exclusion, both configurations, mobile tests, type checking and a signed Release build. Earlier commits still contain the team ID.

## Follow-up PR summary

### fix(mobile): load Node types explicitly for validation tests

Use the existing workspace Node declarations in the mobile TypeScript configuration. Verified zero mobile diagnostics with TypeScript 5.9.3 and VS Code’s 6.0.3. All four mobile tests passed. No dependency or runtime changes.
