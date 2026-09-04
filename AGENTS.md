# TypeCN

TypeCN is an open-source typography system and shadcn registry.

Tagline: Beautiful typography for shadcn.

## Source of truth

Read `docs/SPEC.md` before making architectural or product decisions.

The specification is authoritative.

If a required decision is listed under "Not Yet Decided", do not
silently choose a value or architecture. Surface the decision for
discussion.

## Core principles

- Opinionated defaults. Developer-owned code.
- One hierarchy. Multiple scales. Any font.
- Scales are structural. Fonts are optical.
- Typography first.
- Semantics and visual hierarchy are independent.
- Prefer simple implementations over abstractions.
- Installed TypeCN code belongs to the consumer.

## Scope

TypeCN owns typography.

Do not introduce generic UI components, page-building abstractions,
text-animation libraries, or unrelated design-system functionality.

## Development approach

Prefer:

- TypeScript
- CSS
- Tailwind
- native browser capabilities
- small React primitives
- design tokens
- composition

Avoid unnecessary runtime dependencies and abstractions.

## Current phase

We are currently in Phase 0: Typography Specification.

Do not implement later roadmap phases unless explicitly requested.

See `docs/ROADMAP.md`.

## Before completing work

- Run formatting.
- Run linting.
- Run type checking.
- Run relevant tests.
- Report any unresolved product decisions.