# Architecture

## Stack for Milestone 1

pnpm workspaces + Turborepo monorepo:

```text
apps/mobile     Expo / React Native
apps/web        Next.js companion web
packages/ui     shared primitives and feature UI where feasible
packages/domain types, use cases, validation, copy rules
packages/data   Drizzle schema, repositories, migrations
```

Mobile is the product priority. Web must not dictate mobile interaction patterns.

Next app code lives in `apps/web/src`, and its `@/` imports resolve there. Expo's `@/` imports resolve within `apps/mobile`. Share UI, domain rules, and data contracts through declared `@remain/*` workspace dependencies. Each app owns its screens, routes, and platform integration.

## Technology decision

| Concern     | Candidate                  | Status                         |
| ----------- | -------------------------- | ------------------------------ |
| Mobile      | Expo + React Native        | Adopt for the local foundation |
| Web         | Next.js + React Native Web | Adopt for the companion app    |
| UI/styling  | Emotion Native             | Adopt for shared primitives    |
| Local DB    | SQLite + Drizzle           | Adopt for mobile               |
| Builds      | pnpm + Turborepo           | Adopt with local caching       |
| Future sync | Postgres-backed service    | Deferred                       |

Milestone 0 supports starting Milestone 1. See [VALIDATION.md](VALIDATION.md) for the acceptance evidence and open release checks. The spike validates view transitions. Milestone 1 still needs a typed route structure and production migration policy. The exercise study demonstrates a local, dependency-free schematic and still fallback. The production format and exercise content remain Milestone 3 decisions.

## Milestone 0 validation criteria

- A shared button/card primitive renders on iOS/Android target and web with no Tailwind/NativeWind.
- The styling solution supports tokens, dark mode, responsive web layout, platform-specific escape hatches, and accessible states.
- SQLite migrations and typed repositories work offline on mobile.
- Shared domain tests run without Expo or Next runtime.
- An exercise animation prototype has a no-motion/fallback state and acceptable bundle/runtime behavior.
- Development and production builds are reproducible with documented commands.

## Boundaries

Screens call domain use cases; use cases depend on repository interfaces; repositories own SQLite/Drizzle details. Persist events/records, not derived motivational judgments. Keep sync behind repository boundaries so local behavior remains authoritative until sync exists.

## Deferred sync direction

When justified, add identity, encrypted transport, conflict policy, and Postgres separately. Do not let speculative sync requirements slow the first local-only release.

## Initial Milestone 0 spike implementation — historical snapshot

The trial uses npm workspaces, Expo SDK 54, Next.js 15, React Native Web and Emotion Native. `packages/ui` contains a shared card and button; screen navigation is intentionally just local state. `packages/domain` contains validation and a repository-oriented use case, with no framework imports. `packages/data` implements a Drizzle/Expo SQLite repository and a transactional version-1 migration. The mobile app opens that local database; web is a standalone read-only demonstration and does not access or sync mobile data. No network service is involved in the application flow.

The original abstract animated circle is an engineering study, not exercise content. It starts still, offers play/pause on mobile, and remains still when reduced motion is enabled. Web currently shows only a still. It does not validate an exercise animation format, instructional clarity, replay controls, or runtime performance on a device.

Evidence: domain tests passed; Next production build succeeded (191 kB reported first-load JS); Expo exported iOS and Android Hermes bundles (2.22 MB and 2.23 MB respectively). These are build outputs, not measurements of installed size, startup, memory, runtime performance, or device behavior. Export does not build a native binary. Simulator access failed in the sandbox, so no device, migration, offline/relaunch, screen reader, keyboard focus, contrast, or reduced-motion runtime checks were completed. The repository currently uses JavaScript; compile-time repository typing is not demonstrated. Development server commands are documented but interactive dev startup has not been verified.

Recommendation: **no-go on final stack selection and Milestone 0 exit** until the outstanding criteria are measured. Continue evaluating Expo/Next/Emotion and SQLite/Drizzle on both mobile platforms and web. Compare animation formats with licensed, reviewed sample content; confirm platform escape hatches, navigation, accessibility, dark mode and responsive rendering; exercise seeded migration and offline relaunch; measure performance; and run reproducible native production builds. Tamagui, StyleX, Yarn and Turborepo were not evaluated. Full MVP acceptance criteria in `PRODUCT.md` are deferred to their roadmap milestones, not claimed by this spike.

Proposed, unwired event names: `routine_save_requested`, `routine_saved_local`, `routine_save_failed`, `motion_study_played`, `motion_study_paused`. No analytics SDK or event collection has been added.

### iOS simulator follow-up — 2026-12-13

The earlier simulator-service failure was a sandbox restriction, not a broken Xcode installation. With access to CoreSimulator outside the sandbox, an iPhone 17 running iOS 26.5 launched the SDK 54 spike in Expo Go. The shared card and button rendered; the initial empty state appeared; saving a test routine displayed it, and it remained visible after terminating and relaunching Expo Go. The accessibility tree exposed the headings, buttons and routine-name label. This is a development-mode simulator smoke test with Metro running, not an offline test, seeded migration test, screen-reader evaluation, native production build, Android test, or performance measurement. The go/no-go remains unchanged.

### Validation follow-up — 2026-12-13

See [VALIDATION.md](VALIDATION.md) for the current evidence, exact scope of each check and remaining gates. An iOS simulator Release app now builds and runs with Metro stopped; local records survived relaunch. System dark mode required an Expo configuration fix and now visibly renders on iOS. Node SQLite migration tests and compile-time JSDoc repository checks pass. The React Native Web components and local-state navigation rendered in Chrome. These results supersede the earlier statement that no native build, migration test or dark-mode check had been done; they do not establish Android runtime behavior, airplane-mode operation, device migration, complete accessibility, animation feasibility, or clean-machine reproducibility. The final stack decision and Milestone 0 exit remain **no-go**.

### Package manager follow-up — 2026-12-13

At the user’s direction, the spike now uses pnpm 12.3.4 and Turborepo 2.11.14 with a hoisted node_modules layout and local caching only. The lockfile is `pnpm-lock.yaml`; internal dependencies use `workspace:*`. The isolated trial passed tests, type checks, a web production build, mobile JS exports, and an iOS simulator Release build in both the isolated trial and the migrated project. Converting the dependency tree required regenerating `Podfile.lock`; mixing npm and pnpm node_modules caused a CocoaPods lock mismatch, so a clean pnpm installation is required. Android native and remaining architecture gates still need verification. The earlier npm measurements are historical, not the current installation instructions.

### Android emulator and privacy follow-up — 2026-12-13

The Android API 37 emulator built and launched a test-signed Release APK. A separate test entry verified the actual Expo SQLite/Drizzle repository, preservation of an unversioned seeded table during migration, offline save, and process-relaunch persistence; see [VALIDATION.md](VALIDATION.md) for scope and the initially corrected test-harness race. Interactive testing also confirmed shared UI, navigation, animation controls, persistence after relaunch, and the system dark palette. The Android release APK's merged manifest has no Internet permission, external-storage permission, alert-window permission, or vibration permission, and disables Android backup. Android debug builds retain Internet access for development. Native Android files are currently part of the spike; future regeneration must preserve the release-specific permission removal, Gradle checksum, and test-only signing policy. No network service or sync has been added.

### Web first-paint correction — 2026-12-13

Web theme colors are now CSS custom properties selected by `prefers-color-scheme` in the initial stylesheet, rather than waiting for React hydration. A shared token provider keeps components consistent; native apps still use their system color scheme. Next's server-inserted HTML includes the React Native Web style sheet so the initial markup has its layout rules. The production first-paint integration check verifies that the server HTML contains the rendered classes' rules, token references, and a linked stylesheet containing both palettes. It does not measure a paint timeline or replace a visual browser/accessibility test. The current registry is validated for this static spike route; streaming/suspense and additional pages need separate checks before expanding it.

## Training entry (T01)

The Expo entry registers Training with two typed screen states, Routines and New routine. Android Back returns to the list and delegates to Android at the root. The app uses an iOS safe-area container and Android window insets at the activity root. Native launch backgrounds and the shared theme follow system appearance. UI01 supersedes the original dark-only T01 launch check. The web server emits CSS variables for both modes from packages/ui/tokens.ts so the browser resolves colors before hydration. Use the system typeface until brand fonts are cleared.

The training shell reuses the shared theme provider, card and button. Screens own their heading hierarchy and use scrolling and wrapping to accommodate larger text. The spike remains available through apps/mobile/validation/spike.ts for validation builds. The product shell performs no database reads or writes in T01. See the [task queue](../tasks/README.md) for persistence and builder work.

## Training storage (T03)

The mobile Training entry opens the existing remain-spike.db on launch. The storage hook owns its connection, runs the upgrade before presenting plans and closes the connection on failure or unmount. Drizzle reads active exercises in bundle order and routines by their existing IDs. Renames use the domain validation and save operation. The count on New routine comes from local rows. No network service or telemetry is involved.

An interrupted install rolls back. Try again reopens the database and repeats the transaction from the last committed state. A newer schema or catalog requires a compatible app update. Never clear the database to recover. Proposed events are training_storage_ready and training_storage_retry without routine content or identifiers.

## Internal developer menu (QA01)

Debug uses Metro’s development flag. RemainQA runs the QA configuration with a dedicated bundled entry and existing app identifier for offline device testing. Both shared schemes archive Release. Production exports must omit the menu, fixture names and sample database path. Verify this after changes to entry points or Metro. Android internal offline builds can use ENTRY_FILE=validation/qa-entry.ts with test signing. Never distribute a test build.

## Exercise picker (T04)

New routine requests active exercises from the local repository each time the picker opens or retries. The domain package normalizes names and aliases and toggles selections by permanent ID. The picker owns the query and pending selection. The parent owns the confirmed session order, which survives picker cancellation. Android applies the larger of the keyboard and system bar insets at the activity root. iOS uses the safe area and keyboard avoidance.

The internal QA entry can delay and fail one picker read without writing to SQLite. The production entry excludes this control. Proposed local events are training_picker_opened, training_picker_confirmed and training_picker_retried. No queries or identifiers are logged and no telemetry is sent.
