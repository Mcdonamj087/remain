# Architecture

## Proposed shape — validate before committing

Yarn workspaces + Turborepo monorepo:

```text
apps/mobile     Expo / React Native
apps/web        Next.js companion web
packages/ui     shared primitives and feature UI where feasible
packages/domain types, use cases, validation, copy rules
packages/data   Drizzle schema, repositories, migrations
```

Mobile is the product priority. Web must not dictate mobile interaction patterns.

## Proposed technology

| Concern | Candidate | Status |
| --- | --- | --- |
| Mobile | Expo + React Native | Proposed |
| Web | Next.js | Proposed |
| UI/styling | Emotion or StyleX; evaluate Tamagui | Open validation |
| Local DB | SQLite + Drizzle | Proposed |
| Builds | Yarn + Turborepo | Proposed |
| Future sync | Postgres-backed service | Deferred |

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
