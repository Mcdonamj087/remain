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

## Developer and QA workflow

- Always include a copy-ready Markdown PR title and summary in the response at each task handoff and completion. Save the same summary in the task file and refresh it after fixes or QA. Cover the changes, verification results, and remaining limitations.

- Read [the task index](tasks/README.md) and the selected task before edits. Work one task at a time in dependency order. Finish the current QA handoff before starting another task. The user owns Git staging, commits and pushes. Leave their index and unrelated changes alone.
- Keep plans, status, evidence and checklists in Markdown. Create one file per task under tasks/<platform>/<view-or-aspect>/. Use a stable ID and link the file from the index. The task's Status field is authoritative. Set In progress before implementation. Record blockers and missing evidence explicitly.
- Implement the scoped acceptance criteria, run automated and security checks, and prepare a runnable local build. Document exact beginner-friendly commands, device, starting screen, test data, expected results, recovery steps and limitations. Keep developer evidence separate from the user's unchecked QA boxes. Never claim a manual check the user has not reported.
- Set Ready for QA when implementation and developer checks pass. Record user defects against the same task, reopen and retest. Mark Done only after the user confirms QA or explicitly accepts documented exceptions. Stop at the handoff. Git history is not a task tracker.
- Follow [mobile Training decisions](docs/MOBILE_TRAINING.md). Use Night Relay semantic colors and native 16/24/32 icon sizes with surrounding padding. Support both kg and lb, preserve active workouts, derive estimates from local history and respect unequal set counts. Keep the spike isolated from the product entry point.
