# Decisions and open questions

## Confirmed

T03 uses the existing internal `@remain/domain` workspace package from `@remain/data` for exercise types, catalog checks and the starter revision. Project-owned source, no external license or service cost, supported by Node and Expo on iOS and Android. Reusing the contract avoids duplicating validation in storage. No external package changes.

| Topic | Direction |
| --- | --- |
| Name | Remain |
| Working tagline | “A life in progress.” |
| Core philosophy | Sustainable, non-linear health; no guilt or all-or-nothing framing |
| Product focus | Routine builder, exercises/sets/reps, meals, companion web |
| Platform | Mobile first, shared UI/domain where appropriate |
| Styling constraints | No Tailwind/NativeWind; prefer Emotion/StyleX |
| Initial cost | Free assets/services only; paid additions need approval |

## Milestone 0 stack decision — 2026-12-14

Owner: project team. **Go for the local foundation with Expo / React Native, Next.js / React Native Web, Emotion Native, SQLite / Drizzle, and pnpm / Turborepo.** The shared primitives work on all three targets, browser CSS supplies the initial theme, and the mobile repository passed release-app persistence checks. Emotion already meets the spike's needs. StyleX and Tamagui remain alternatives if a concrete limitation appears. Postgres sync stays deferred. [Validation record](VALIDATION.md)

Use strict TypeScript for app code, shared packages, tests, and configuration. Domain and database contracts now use native TypeScript types. Node 24 runs the tests directly with type stripping. Test imports use workspace package names where Node needs to resolve them without app-specific alias settings. JavaScript in the Expo CLI patch is upstream code, and generated JavaScript bundles and third-party dependencies stay in their tooling formats. The preserved legacy web page is a text archive.

Visual design remains open. The spike screens and light and dark palettes are placeholders for testing the shared components and first paint. Treat them as provisional while the design is explored in Figma. [Design system notes](DESIGN_SYSTEM.md)

Use built-in React Native Animated for the feasibility study. The original elbow illustration and still poses require no external asset, license fee, or additional runtime. A reusable animation can be proven now, while the formats that would serve a curated library need equivalent reviewed samples. Compare Lottie for authored vector motion, Rive for interactive state machines and an additional native runtime, and Expo Video for local playback of recorded movement during Milestone 3. Do not select a production renderer or accept exercise content until that comparison and review. [Lottie React Native](https://github.com/lottie-react-native/lottie-react-native) · [Rive runtime](https://rive.app/docs/runtimes/react-native/react-native) · [Expo Video](https://docs.expo.dev/versions/latest/sdk/video/)

## Open risks / required validation

1. **Brand:** name/tagline clearance is outstanding; do not present either as legally cleared.
2. **Assets:** source, license, redistribution terms, and attribution are unverified.
3. **Exercise form:** content/animation accuracy needs qualified review.
4. **UI stack:** confirm cross-platform styling, accessibility, maintenance and bundle tradeoffs.
5. **Health data:** establish privacy posture and data-export expectations before beta.

## Decision protocol

Record the question, options, evidence, owner, date, and decision in this file. Any paid service, user-account requirement, clinical claim, or scope expansion needs explicit approval.

## Code quality tooling — 2026-12-14

Use ESLint for correctness and Prettier for formatting. All packages below are MIT licensed, free development dependencies that run under Node on macOS, Linux, and Windows. None is part of the app runtime.

| Dependency | Purpose | Alternatives |
| --- | --- | --- |
| `eslint`, `@eslint/js` | Lint JavaScript with the official recommended rules and flat configuration | Biome, Oxlint |
| `typescript-eslint` | Parse TypeScript and apply its recommended lint rules | Biome, Oxlint, relying on `tsc` alone |
| `@eslint-react/eslint-plugin` | Validate JSX and check hook order and effect dependencies | Framework presets, targeted manual review |
| `@next/eslint-plugin-next` | Apply Next.js rules to the web app, aligned with its Next version | Full `eslint-config-next` preset, manual checks |
| `globals` | Declare browser and Node globals for the appropriate files | Maintain lists in the config |
| `jiti` | Load `eslint.config.ts` in the CLI, editor, and Next build | Use a JavaScript config or ESLint's experimental native TypeScript flag |
| `prettier` | Format source and configuration consistently with an 88-column print width | Biome formatter, editor-specific formatting |

Keep the configurations at the workspace root. Format application source and config while excluding generated native projects, lockfiles, patches, and archived outputs. Run lint, format checking, and type checking together with `pnpm check`.

## Milestone 0 dependency candidates — 2026-12-13

Owner: project team. Decision: trial only; none is a final stack commitment. All listed packages are free/open source, with no service subscription required. Platform support describes the intended spike targets, not a validation result. Transitive licenses still require a release audit.

| Dependency | Purpose | License | Platforms | Alternatives |
| --- | --- | --- | --- | --- |
| expo, expo-sqlite, expo-status-bar | Mobile runtime, SQLite, status bar | MIT | iOS, Android; Expo also web | Bare React Native, platform SQLite drivers |
| react, react-dom, react-native, react-native-web | UI rendering across targets | MIT | iOS, Android, web | Separate native and web components |
| next | Web app and routing | MIT | Web/server | Expo web, Vite |
| @emotion/native, @emotion/react | Token-based styles | MIT | React Native and web | StyleX, React Native StyleSheet, Tamagui after validation |
| drizzle-orm | Typed SQLite repository | Apache-2.0 | SQLite-capable runtimes | SQL directly, Kysely |
| typescript, @types/react, @types/node | Type checking | Apache-2.0, MIT, MIT | Development | JavaScript |

Build orchestration: npm workspaces (bundled with Node, Artistic-2.0) are a minimal trial alternative to Yarn/Turborepo. Navigation uses platform primitives for this small spike; a navigation library remains unselected. Animation is an original abstract shape, not an exercise or external asset; evaluate Lottie, Rive and video before a product decision.

## Spike result — 2026-12-13

Question: should the proposed stack be adopted? Owner: project team. Decision: **not yet**. Next production build and Expo iOS/Android JS exports passed, and independent domain tests passed. These establish build compatibility only. Device runtime, offline SQLite persistence and migration, actual accessibility, responsive/dark rendering, animation alternatives and native production builds remain unverified. Emotion Native shares a small primitive across the bundlers, but its practical platform escape hatches and accessibility are not yet assessed. npm workspaces avoid additional orchestration during the spike; no comparison with Yarn/Turborepo was made. Next's reported first-load JS is 191 kB, while exported mobile JS bundles are 2.22/2.23 MB; these are not a performance verdict. npm reported deprecated transitive dependencies during installation; audit and update before any release. Do not call this stack validated.

Asset inventory: the circle and UI are original code-generated shapes; no external images, fonts, exercise media, or other assets were added. No exercise or form claim was added. Exercise media rights and expert review remain open.

Follow-up: the iOS simulator is functional outside the sandbox. On an iPhone 17 simulator, Expo Go displayed the shared UI and a test routine persisted across an Expo Go termination and relaunch. This improves confidence in the basic iOS integration but leaves the offline, migration, Android, accessibility and production-build gates open; the stack decision remains provisional.

### Validation and dependency follow-up — 2026-12-13

The simulator Release app runs independently of Metro and keeps local records across relaunch. iOS dark mode works after enabling Expo's automatic appearance. A typed JSDoc repository contract and Node SQLite migration tests now pass. Next and Drizzle were updated within their existing major lines to 15.5.29 and 0.45.4 after the registry audit identified advisories; after compatible transitive updates the audit still reports three high and twenty moderate affected packages, requiring further investigation. These results do not close the outstanding native Android, network-disabled, migration, accessibility, media and reproducibility gates. [VALIDATION.md](VALIDATION.md) is the current decision record. Expo/Next/Emotion/Drizzle remain candidates, not an adopted architecture.

### Package manager candidate and security priority — 2026-12-13

Owner: project team. The user has identified pnpm and Turborepo as the intended candidate and requested that security remain a top priority. The original handoff named Yarn plus Turborepo as a proposal; npm workspaces was only a spike shortcut. Evaluate pnpm plus Turborepo rather than treating that shortcut as a decision. The tools are free and MIT-licensed: pnpm manages dependencies and workspaces (alternatives: npm, Yarn); Turborepo orchestrates and caches workspace tasks (alternatives: package-manager scripts, Nx). They run on macOS, Linux, and Windows development environments; neither is an application runtime. Record versions and verify Expo/Next, native builds, lockfile reproducibility, and security implications before adopting. Expo documents pnpm support and notes native dependencies may require a hoisted layout: https://docs.expo.dev/guides/monorepos/ . Do not enable remote caching or transmit source/build artifacts to a service as part of this evaluation.

The spike was moved to pnpm 12.3.4 and Turborepo 2.11.14 after the trial passed workspace tests, type checking, the web production build, mobile JS exports, and an isolated iOS Release simulator build. Local-only caching and a hoisted layout are the current trial settings. The npm lockfile was replaced, internal workspace references were made explicit, and the native lockfile regenerated; this is a candidate pending Android native and the remaining security and architecture checks, not a final Milestone 0 sign-off.

### Android system appearance dependency — 2026-12-13

Candidate: `expo-system-ui` (MIT; free, no service). Purpose: apply the configured system/light/dark appearance to Expo's native Android root view; supports Android and iOS, with web support where provided by Expo. Alternatives: platform-specific native configuration or fixing the appearance to one theme. Expo prebuild explicitly reported the module is required for Android `userInterfaceStyle`; add the SDK-compatible version and validate on the emulator. No paid functionality or network service is involved.

### Android build tools — 2026-12-13

Build-only candidates: Gradle 8.14.9 (Apache-2.0, free, macOS/Linux/Windows; alternative: another Android Gradle Plugin-compatible Gradle version) and Eclipse Temurin JDK 17 (GPL-2.0 with Classpath Exception, free, macOS/Linux/Windows; alternatives: another compatible OpenJDK 17/21 distribution). They do not ship in the app. The Expo-generated Gradle 8.14.3 is older than a security-fix release; validate the same-series update. Android Studio bundled Java 25 is incompatible with Gradle 8.14.3. Pin and checksum the Gradle wrapper; verify downloaded JDK binaries against the publisher's checksum. Sources: https://docs.gradle.org/8.14.9/release-notes.html and https://adoptium.net/docs/faq/ .

Android follow-up: the emulator Release build and offline SQLite/Drizzle save, seeded unversioned migration, and process restart succeeded. Expo system UI was added to support automatic Android appearance; actual visual and accessibility checks remain open. Android backup and unused release permissions were removed and the APK manifest inspected. A debug-signed APK is for testing only. Gradle 8.14.9 and JDK 17 built successfully; 25 high and 7 moderate pnpm advisory entries remain under investigation. These results improve confidence but do not satisfy the remaining animation, security, accessibility, Android UI, and cross-platform release gates.

Release signing is unsigned by default. `-PremainTestSigning=true` opts into the local Android debug signature for emulator testing only; signing keys are excluded from Git. The APK manifest is checked with `apps/mobile/validation/check-android-apk.sh`, including merged permissions and backup state. Native generation must preserve these security settings.

### Transitive security remediation experiment — 2026-12-13

Test scoped overrides for existing transitive tools: PostCSS 8.5.35 (MIT, free CSS processing; alternative: upstream framework updates), image-size 2.3.0 (MIT, free image metadata parsing; alternatives: upgraded Metro or another compatible parser), and node-tar 8.1.8 (ISC, free archive processing; alternatives: upgraded Expo CLI or another compatible archive library). These are Node build/web-toolchain dependencies on macOS/Linux/Windows, not new app features or services. PostCSS remains within major version 8; image-size 1→2 and tar 7→8 are major-version changes, so test the actual Metro, Expo, web and native builds in isolation before considering an override. Do not treat a clean advisory count as proof of safety.

The image-size 2.x override broke Metro's file-path image loading in an actual PNG bundle, so it was rejected despite eliminating audit findings. An alternative under test updates Expo's pinned Metro family from 0.83.3 to 0.83.8 (MIT, free, iOS/Android/web bundler; alternative: await an Expo SDK update) while keeping the family versions aligned. Metro 0.83.8 no longer depends on image-size. This is an override of Expo's pinned transitive versions and requires continued compatibility testing; the application does not use a separate image-size override.

Additional isolated security trial: glob 14.0.6 and minimatch 11.0.8 (both BlueOak-1.0.0, free Node build tools on macOS/Linux/Windows) address the remaining moderate glob-pattern advisories. They are transitive tooling, not app runtime features. Alternative: wait for compatible upstream dependency updates. Because this requires major-version overrides, test only affected dependency ranges and verify Metro, Expo, native builds, and glob behavior before adoption; preserving older unaffected consumers may be necessary.

Web first-paint decision: use browser-resolved CSS theme variables and server-inserted React Native Web styles for the existing static Next route. This avoids depending on hydration for system-theme selection or base layout. Verify initial output and visual behavior for any future route or streamed component; native themes continue using the platform color scheme. No dependency was added.

Security remediation decision: the isolated trial used Metro 0.83.8 consistently across Expo's Metro family, PostCSS 8.5.35, tar 8.1.8, glob 14.0.6 for consumers requesting glob 13+, and minimatch 11.0.10 for consumers requesting minimatch 7+. All are free build-time tools; Metro/PostCSS are MIT, tar is ISC, glob/minimatch are BlueOak-1.0.0. Alternatives include adopting newer Expo/Next releases with upstream-supported fixes. Expo CLI 54.0.28's tar 7 streaming API is incompatible with tar 8; a version-scoped pnpm patch adapts its template extraction, with regression coverage for valid and malformed archives, path transformation and checksum. The overrides and patch are temporary compatibility risks, not blanket evidence of security: re-evaluate them at every Expo upgrade, remove them when upstream supports patched dependencies, and run image bundling, native builds, prebuild and archive tests. The isolated trial reported no high or critical advisories and one moderate glob 7 advisory; React Native codegen still depends on that older API. Do not override glob 7 with a breaking major version without a compatible migration and validation.

### Local Fast Refresh

The existing Expo CLI 54.0.28 patch translates Metro 0.83.8 grouped file changes for Expo’s legacy observers. Otherwise the first watched save can terminate Metro. It also passes the localhost choice to the HTTP listener so the simulator workflow binds only to 127.0.0.1. LAN mode remains explicit for physical devices. No dependency versions changed. Recheck both listener scope and live saves after upgrading Expo or Metro and retire these changes when upstream handles both.
