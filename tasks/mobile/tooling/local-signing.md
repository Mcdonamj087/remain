# iOS · Local signing

**Status** — Ready for QA

[Setup and recovery](../../../docs/IPHONE_TESTING.md#configure-signing)

## Manual QA

- [ ] Reopen the Xcode workspace and select your iPhone. Leave the Team selector alone.
- [ ] Run the Release build. Confirm Remain Spike opens.
- [ ] Restore the shared Run scheme to Debug and run `pnpm --filter @remain/mobile test` from the repository root. Confirm the signing test passes.

## PR summary

### fix(ios): keep personal signing settings local

Load the developer team from an optional Git-ignored configuration for Debug and Release. Add a regression test and update the iPhone setup guide.

Verified Git exclusion, both configurations, mobile tests, type checking and a signed Release build. Earlier commits still contain the team ID.
