# UI01 · Shared components and app-wide themes

**Status** — Ready for QA

## Design review

[Foundations](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=53-297) defines the 16 dark roles. The action-primary swatch caption says #A579FF. Use the bound #A679FF and suggest updating the caption. The error swatch shows #FF5C70 without a corresponding binding in the returned variables. Suggest binding it. Light colors are provisional. Both platforms follow system appearance.

The [regular button](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=53-562) uses radius/12, horizontal space/16, vertical space/12 and action-primary #A679FF. Keep the existing 48-point minimum touch height for accessibility. The design shows 44. Retain native text scaling.

The [routine card](https://www.figma.com/design/XLAuCx3GwNVLXdfBuGkJBK/Untitled?node-id=42-243) uses radius/24 and space/16. Its 14px internal gap is unbound. Suggest adding space/14 to Foundations if this spacing is intentional. The code keeps 14 until a design decision. No edits were made to Figma.

## Developer evidence

The Training shell now uses shared colors, font sizes and spacing. Web and mobile share the same card and button styles. SQL and Drizzle changes are explanatory comments only. No new dependencies or permissions.

TypeScript, ESLint, formatting, 19 mobile and package tests, Android Release and signed iOS QA builds, Next production build and the server first-paint test passed.

The iPhone 17 simulator changed card, button, background and text colors live. Android Release passed manifest checks.

## Manual QA

Use the [RemainQA scheme](../../mobile/tooling/QA01-developer-menu.md) and press Command-R to rebuild.

- [ ] In Settings → Display & Brightness try Light and Dark. In each mode check the status bar, Routines, New routine and developer menu. Reopen the app and check for a flash of the opposite palette. Restore your original appearance.
- [ ] On Routines check the title and New routine button at normal and larger text sizes. Wrapping is fine. Clipping is a defect.
- [ ] Load sample routines. Check card spacing, Rename, Cancel and the developer menu.
- [ ] Switch to normal data and restore your preferred text size.

## PR title

Share light and dark themes across mobile and web

## PR summary

- Use Figma Foundations for dark mode and add provisional light colors for all 16 roles.
- Follow system appearance and deliver both web palettes before hydration.
- All 20 tests passed. Verified live switching on the iOS simulator. Physical iPhone review is pending.
