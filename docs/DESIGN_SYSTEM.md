# Design system

Visual design is still open. The spike screens, typography, and light and dark palettes are placeholders. The principles below guide exploration. Use Figma to explore directions before committing to a theme or production component designs.

## Principle

Calm, capable, and forgiving. The interface should feel like a personal field notebook, not a performance dashboard.

## Visual direction

- Generous whitespace, clear hierarchy, warm-neutral surfaces, restrained accent color.
- Data earns visual prominence only when it helps someone choose a next action.
- Use progress as context (e.g., “2 sessions this week”), never as a moral score.
- Avoid red failure states for skipped or postponed plans.

## Core tokens (initial)

- `surface`, `surfaceRaised`, `text`, `textMuted`, `border`, `accent`, `accentSoft`, `success`, `warning`, `danger`.
- 4-point spacing scale; 44px minimum touch targets; visible keyboard focus; semantic text styles.
- Support system/light/dark themes from the first token implementation.

## Components

`Button`, `IconButton`, `Card`, `SectionHeader`, `Chip`, `ProgressContext`, `RoutineBlock`, `SetLogger`, `MealCard`, `BottomSheet`/dialog, `EmptyState`, `ReturnState`.

## Interaction rules

- Completing, adapting, postponing, or skipping are deliberate actions with clear undo where feasible.
- Animation respects reduced-motion settings; every animation has a still/step fallback.
- Form inputs retain entered work across navigation and offline transitions.
- Never block a log because a plan was missed or incomplete.

## Content examples

Good: “What feels manageable today?” / “Saved for when you return.”

Avoid: “Don’t break your streak.” / “Make up for yesterday.”

## Web first paint

The web applies its light or dark token values through CSS custom properties and `prefers-color-scheme` in the initial stylesheet. Server-rendered React Native Web layout rules accompany the initial HTML, so appearance and layout do not wait for hydration. Native apps use the shared provider with the platform color scheme. Keep both palettes aligned when tokens change, and verify first paint as well as hydrated interactions.
