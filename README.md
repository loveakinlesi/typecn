# TypeCN

Beautiful typography for shadcn.

TypeCN is an open-source typography system for React, distributed through the
shadcn registry. It provides 19 variants across nine roles, one small `Text`
primitive and Tailwind CSS v4 tokens, all installed into your project as source.

## Install

```bash
npx shadcn@latest add https://typecn.dev/r/text.json
```

```tsx
import { Text } from "@/components/ui/text";

<Text as="h2" variant="title-3-lg">
  Section heading
</Text>;
```

`variant` sets the look, `as` sets the element, `className` overrides anything.

## Development

```bash
pnpm install
pnpm dev             # website at localhost:3000
pnpm registry:build  # regenerate CSS, registry.json and public/r
pnpm test
pnpm lint && pnpm typecheck && pnpm format:check
```

Variant values live in `src/registry/variants.ts`. `scripts/build-registry.ts`
generates `src/registry/typecn/typecn.css` and `registry.json` from it.

## Docs

- [`docs/SPEC.md`](docs/SPEC.md): product specification and principles
- [`docs/SPEC-v0.1.md`](docs/SPEC-v0.1.md): approved v0.1 design baseline
  (hierarchy, API, tokens)
- [`docs/ROADMAP.md`](docs/ROADMAP.md): milestones to v1.0
