# Remain — Project Handoff

**Working tagline:** *A life in progress.*

Remain is a mobile-first health companion for sustainable, non-linear living. It helps people build routines, plan and log movement and meals, and return after interruptions without guilt, streak pressure, or all-or-nothing framing.

## Start here

1. Read [PRODUCT.md](docs/PRODUCT.md) and [DECISIONS.md](docs/DECISIONS.md).
2. Run the Milestone 0 validation in [ROADMAP.md](docs/ROADMAP.md) before committing to the proposed stack.
3. Use [CODEX_KICKOFF.md](CODEX_KICKOFF.md) as the first implementation prompt.

## Package map

| File | Purpose |
| --- | --- |
| `AGENTS.md` | Working rules for implementation agents |
| `docs/PRODUCT.md` | Product intent, scope, acceptance criteria |
| `docs/ARCHITECTURE.md` | Proposed technical shape and validations |
| `docs/DESIGN_SYSTEM.md` | Brand and interaction language |
| `docs/DATA_MODEL.md` | Initial local-first data model |
| `docs/EXERCISE_LIBRARY.md` | Movement content and animation rules |
| `docs/ROADMAP.md` | Milestones and release gates |
| `docs/DECISIONS.md` | Decisions, proposals, and open risks |
| `docs/EVALS.md` | Product and engineering evaluation plan |

## Constraints that must survive implementation

- No Tailwind or NativeWind.
- Prefer CSS-in-JS (Emotion or StyleX); evaluate Tamagui rather than assuming it.
- Mobile first; companion web shares UI and domain logic where it genuinely can.
- Use free assets/services initially. Do not add paid dependencies or services without approval.
- Asset licensing, exercise-form accuracy, and brand clearance are not yet verified.

## Milestone 0 spike

Install Node 24.14.0 and pnpm 12.3.4 (the tested versions), then run `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm typecheck`, `pnpm web`, or `pnpm mobile`. For production bundle checks use `pnpm build:web` and `pnpm --filter @remain/mobile run export`. Turborepo runs workspace tasks with local caching. Expo mobile execution requires a compatible simulator/device and Expo Go or a development build. The web demo has no connection to mobile storage. Milestone 0 cleared the stack for the local foundation. [Architecture](docs/ARCHITECTURE.md)

Detailed test results and remaining gates are in [Milestone 0 validation](docs/VALIDATION.md).

Run `pnpm check` before committing to check ESLint, Prettier, and TypeScript. Run `pnpm format` to apply Prettier to the workspace source and configuration. ESLint checks JavaScript, TypeScript, JSX, React Hooks, and Next.js rules. Editors can use the repository's Prettier configuration for format on save. The spike's layout and palette are temporary while visual design is explored in Figma.

For Android, install Android Studio, its SDK/emulator, and a compatible JDK 17; set `JAVA_HOME` and `ANDROID_HOME`, then run `cd apps/mobile/android && ./gradlew -PreactNativeArchitectures=arm64-v8a assembleRelease`. The explicit `remainTestSigning` option signs with a local debug key solely for emulator testing; do not publish that APK. Without the option the release output is unsigned. See [validation results](docs/VALIDATION.md) for the test-only repository harness and security gates.

For an iOS simulator Release build, install Xcode and CocoaPods, then run `pod install --deployment` from `apps/mobile/ios`. From that directory, run `xcodebuild -workspace RemainSpike.xcworkspace -scheme RemainSpike -configuration Release -sdk iphonesimulator -destination 'platform=iOS Simulator,name=iPhone 17' -derivedDataPath /tmp/remain-derived CODE_SIGNING_ALLOWED=NO build`. Use a terminal with the tested Node version on `PATH` for both native builds.

To check initial web styles, start the production server (`pnpm build:web`, then `pnpm --filter @remain/web exec next start`) and run `REMAIN_TEST_WEB_URL=http://127.0.0.1:3000 node --test apps/web/validation/first-paint.test.mts`. The check inspects server HTML and CSS without executing client JavaScript.
