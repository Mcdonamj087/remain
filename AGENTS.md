# AGENTS.md — Remain

## Product guardrails

Build for continuity, not compliance. Never imply that missed days erase progress, that a streak is a measure of worth, or that users must “start over.” Favor language such as “return,” “adapt,” “continue,” and “what fits today?”

## Implementation guardrails

- Do not introduce Tailwind or NativeWind.
- Prefer Emotion or StyleX for app-owned styling. Tamagui is a candidate only after the Milestone 0 spike validates its cross-platform fit, theming, accessibility, build behavior, and escape hatches.
- Keep domain logic independent from screen components and platform APIs.
- Use TypeScript for app code, shared packages, tests, and configuration where the tool supports it. Record any JavaScript source exception in `docs/DECISIONS.md`.
- Start local-first. Sync, authentication, cloud backups, subscriptions, and social features are out of MVP unless explicitly approved.
- Use only free assets/services initially; document license/source for every external asset.
- Treat exercise instructions and animations as educational content, not medical advice. Flag uncertain form claims for expert review.

## Definition of done

A feature is done when it has: an empty/loading/error state where applicable; accessible labels and touch targets; offline behavior considered; analytics/event naming proposed (not necessarily wired); tests at the appropriate layer; and acceptance criteria checked against `docs/PRODUCT.md`.

## Working rhythm

Before adding a dependency, record purpose, license, cost tier, platform support, and alternatives in `docs/DECISIONS.md`. Update architecture/data docs in the same change when behavior or persistence changes.

## Security guardrails

- Treat security and privacy as priorities throughout design, implementation, dependency selection, testing, and release.
- Minimize dependencies, permissions, data collection, and attack surface. Never commit secrets, credentials, or sensitive user data.
- Use pinned, reproducible dependencies and review relevant security advisories and licenses when adding or updating packages. Investigate and remediate material findings; document exposure, mitigations, and unresolved risks rather than treating an audit count alone as a verdict.
- Keep health-related data local by default; validate data handling, storage, export, and recovery before beta. Do not add network services or broaden access without the existing scope approvals.
- Run appropriate security checks for each change and do not call a release ready while material unresolved security issues remain.
