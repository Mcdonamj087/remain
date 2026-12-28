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
