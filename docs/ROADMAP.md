# TypeCN Roadmap

Target: stable v1.0 in March 2027. Source: TypeCN Specification v0.1.

| # | Milestone | Due | Done when | Status |
| - | --------- | --- | --------- | ------ |
| 1 | Scope & Design | Nov 2026 | Hierarchy, component API, responsive scaling rules and tokens defined | Approved 1 Dec 2026 (responsive sizes deferred) |
| 2 | Core implementation | Jan 2027 | Text primitive, typography components and tokens, with automated tests for core functionality and accessibility | In progress |
| 3 | Registry integration & documentation | Feb 2027 | shadcn registry live; interactive docs site with examples, install guides, customisation options | Not started |
| 4 | Published release | Mar 2027 | Stable, documented v1.0 published; validated in at least two React apps | Not started |
| 5 | Feedback & iteration | Apr 2027 | Feedback from at least three developers; key usability issues fixed; improvement release | Not started |

## Done so far

- 19 variants as Tailwind v4 tokens (`--text-*`, `--leading-*`, `--tracking-*`)
  and font roles (`--font-display`, `--font-heading`, `--font-body`)
- `Text` primitive with `as` / `variant` / `className`
- shadcn registry item `text` built to `public/r/text.json`
- Website: landing page and live specimen

## Still open

See "Decisions to finalise" in `SPEC-v0.1.md` and "Not Yet Decided" in `SPEC.md`.
