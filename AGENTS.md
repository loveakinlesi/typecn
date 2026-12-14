# TypeCN

TypeCN is an open-source typography system and shadcn registry.

Tagline: Beautiful typography for shadcn.

## Source of truth

Read `docs/SPEC.md` before making architectural or product decisions.

The specification is authoritative.

`docs/SPEC-v0.1.md` (approved 1 Dec 2026) is the newer design baseline: where
it and `docs/SPEC.md` differ on hierarchy, component API or tokens, v0.1 wins.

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

Milestone 2: Core implementation (Dec 2026 – Jan 2027).

Do not implement later roadmap phases unless explicitly requested.

See `docs/ROADMAP.md`.

## Before completing work

- Run formatting.
- Run linting.
- Run type checking.
- Run relevant tests.
- Report any unresolved product decisions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
