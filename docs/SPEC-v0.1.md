
# TypeCN Specification v0.1
2026-11-23 ·  · Proposed design baseline
TypeCN is an open-source typography design system for React, distributed through the shadcn/ui registry, targeting a stable v1.0 in March 2027. Every value below is the proposed baseline, subject to validation in the Scope & Design milestone ending 30 November 2026.
 |  | 
Category
 | Open source · developer tools · design systems
 | 
Technology
 | React, TypeScript, CSS, Tailwind CSS v4, shadcn/ui
 | 
Timeline
 | November 2026 – April 2027
 | 
Current phase
 | Scope & Design
 | 
Target release
 | v1.0 by March 2027
 | 

## Overview
TypeCN replaces arbitrary CSS classes with a structured system of typography components, a Text primitive, responsive scales, design tokens and composable patterns. It follows the shadcn/ui model: developers install components into their own app, own the source and customise it without a heavyweight dependency.
Vision. Make typography as easy to implement, consistent, accessible and customisable as modern UI component libraries.
Mission. Give developers a complete typography foundation combining visual consistency, semantic HTML, responsive behaviour, flexibility and straightforward installation.
Core philosophy. Typography should be systematic by default, expressive when needed, and completely owned by the developer.

### Problems it solves
Problem
 | What happens today
 | 
Inconsistent typography
 | Arbitrary sizes, weights and line heights with no defined hierarchy
 | 
Repeated implementation
 | Heading, paragraph, caption and text components rebuilt in every project
 | 
Poor responsiveness
 | Fixed sizes or fragmented media queries
 | 
Limited customisation
 | Components tightly coupled to one framework or design system
 | 
Semantic inconsistency
 | Visual heading styles tied to HTML heading levels
 | 
Fragmented tokens
 | Typography values scattered across CSS files and components
 | 

## Goals
Establish a consistent typography hierarchy for React applications.
Provide reusable, accessible typography components.
Support responsive and fluid typography.
Separate semantic HTML meaning from visual presentation.
Enable theme customisation through CSS design tokens.
Integrate cleanly with Tailwind CSS v4.
Distribute components through the shadcn/ui registry.
Provide reusable presets and compositions.
Offer comprehensive documentation and interactive examples.
Stay lightweight, composable and extensible.

## Typography architecture
The Text primitive is the one component every other layer is built on; compositions sit on top as demonstrations, not installable products.

### Architectural principles
Principle
 | Meaning
 | 
Semantic-first
 | HTML semantics stay independent of visual style
 | 
Composable
 | Components fit existing layouts and UI systems
 | 
Token-driven
 | Every value is configurable through documented CSS variables
 | 
Responsive
 | Type adapts to viewport size
 | 
Accessible
 | Readable text, browser zoom, keyboard contexts, sound document structure
 | 
Framework-light
 | Presentation relies on CSS, not runtime JavaScript
 | 
Developer-owned
 | Installed into the consuming app, not hidden in a dependency
 | 

## Typography hierarchy
TypeCN proposes 19 foundational variants across nine roles. Roles define visual appearance only, never the HTML element.
Role
 | Variants
 | Purpose
 | 
Display
 | display-lg, display-sm
 | Hero sections, campaign headings, expressive text
 | 
Title 1
 | title-1-lg, title-1-sm
 | Primary page headings
 | 
Title 2
 | title-2-lg, title-2-sm
 | Major section headings
 | 
Title 3
 | title-3-lg, title-3-sm
 | Subsection headings
 | 
Title 4
 | title-4-lg, title-4-sm
 | Cards, smaller sections
 | 
Subtitle
 | subtitle-lg, subtitle-sm
 | Supporting headings and introductory text
 | 
Body
 | body-lg, body-md, body-sm
 | Paragraphs, interface copy, long-form content
 | 
Compact
 | compact-md, compact-sm
 | Dense interface text and metadata
 | 
Caption
 | caption-md, caption-sm
 | Labels, descriptions, supporting information
 | 
Naming. Variants follow {role}-{size} (display-lg, title-1-sm, body-md, caption-sm): predictable, extensible and friendly to TypeScript autocomplete.
Semantic independence. Visual style never dictates document structure. The heading below is semantically an h2 while using the title-3-lg style:
<
  Section Heading
]]><]]>
## Weights, line heights and letter spacing
Signed off. Every variant has a weight, a unitless line height and a letter spacing in em. Because none of them depends on pixel size, they hold whatever sizes the responsive scale sets later.
Variant
 | Weight
 | Line height (--leading-*)
 | Letter spacing (--tracking-*)
 | 
display-lg
 | 700
 | 1.0
 | -0.03em
 | 
display-sm
 | 700
 | 1.05
 | -0.025em
 | 
title-1-lg
 | 700
 | 1.1
 | -0.02em
 | 
title-1-sm
 | 700
 | 1.1
 | -0.02em
 | 
title-2-lg
 | 600
 | 1.15
 | -0.015em
 | 
title-2-sm
 | 600
 | 1.15
 | -0.015em
 | 
title-3-lg
 | 600
 | 1.2
 | -0.01em
 | 
title-3-sm
 | 600
 | 1.25
 | -0.01em
 | 
title-4-lg
 | 600
 | 1.25
 | -0.005em
 | 
title-4-sm
 | 600
 | 1.3
 | -0.005em
 | 
subtitle-lg
 | 500
 | 1.4
 | 0
 | 
subtitle-sm
 | 500
 | 1.45
 | 0
 | 
body-lg
 | 400
 | 1.6
 | 0
 | 
body-md
 | 400
 | 1.6
 | 0
 | 
body-sm
 | 400
 | 1.55
 | 0
 | 
compact-md
 | 400
 | 1.4
 | 0
 | 
compact-sm
 | 400
 | 1.35
 | 0.005em
 | 
caption-md
 | 500
 | 1.4
 | 0.01em
 | 
caption-sm
 | 500
 | 1.35
 | 0.02em
 | 

### The rules behind the values
Weight follows role, not size. 700 for Display and Title 1, 600 for Titles 2–4, 500 for Subtitle and Caption, 400 for Body and Compact. The -lg and -sm of a role always share a weight, so switching size never changes emphasis.
Line height tightens as type grows. It runs from 1.0 on display-lg to 1.6 on body text. Within Titles 3–4 and Subtitle, the -sm is one step looser than its -lg, because smaller headings wrap more often.
Reading text stays at 1.55–1.6. That keeps body copy above the 1.5 line height WCAG 1.4.12 asks content to tolerate. Compact (1.35–1.4) is for dense UI, not paragraphs.
Tracking is negative for large type, zero for reading sizes, positive for small type. It runs from -0.03em on display-lg to 0 at Subtitle and Body, then +0.005em to +0.02em on Compact and Caption, so small text stays legible.
Fonts may adjust these optically. Per SPEC.md §19–20, a curated font profile can correct leading or tracking for its typeface; these are the defaults for the system font stack.

## Responsive typography system
Every variant except the two captions scales fluidly with CSS clamp() between a 360px and a 1440px reference viewport; captions stay fixed so text never drops below 12px. Minimums and maximums are in rem so browser text zoom keeps working.

### Proposed per-variant scale
Deferred. Sizes and fluid scaling are parked for later. The table below is a placeholder that starts from SPEC.md §38 (Title 1–3 take its H1–H3 ranges, Title 4 takes Title, body-md takes Body); the -sm sizes, body-lg and body-sm are unreviewed proposals.
Variant
 | Min (px, 360)
 | Max (px, 1440)
 | Scaling
 | --text-{variant}
 | 
display-lg
 | 48
 | 96
 | Fluid
 | clamp(3rem, 2rem + 4.4444vw, 6rem)
 | 
display-sm
 | 40
 | 80
 | Fluid
 | clamp(2.5rem, 1.6667rem + 3.7037vw, 5rem)
 | 
title-1-lg
 | 40
 | 72
 | Fluid
 | clamp(2.5rem, 1.8333rem + 2.963vw, 4.5rem)
 | 
title-1-sm
 | 34
 | 60
 | Fluid
 | clamp(2.125rem, 1.5833rem + 2.4074vw, 3.75rem)
 | 
title-2-lg
 | 32
 | 52
 | Fluid
 | clamp(2rem, 1.5833rem + 1.8519vw, 3.25rem)
 | 
title-2-sm
 | 28
 | 44
 | Fluid
 | clamp(1.75rem, 1.4167rem + 1.4815vw, 2.75rem)
 | 
title-3-lg
 | 26
 | 36
 | Fluid
 | clamp(1.625rem, 1.4167rem + 0.9259vw, 2.25rem)
 | 
title-3-sm
 | 22
 | 30
 | Fluid
 | clamp(1.375rem, 1.2083rem + 0.7407vw, 1.875rem)
 | 
title-4-lg
 | 22
 | 28
 | Fluid
 | clamp(1.375rem, 1.25rem + 0.5556vw, 1.75rem)
 | 
title-4-sm
 | 18
 | 24
 | Fluid
 | clamp(1.125rem, 1rem + 0.5556vw, 1.5rem)
 | 
subtitle-lg
 | 18
 | 22
 | Fluid
 | clamp(1.125rem, 1.0417rem + 0.3704vw, 1.375rem)
 | 
subtitle-sm
 | 16
 | 18
 | Fluid
 | clamp(1rem, 0.9583rem + 0.1852vw, 1.125rem)
 | 
body-lg
 | 18
 | 20
 | Fluid
 | clamp(1.125rem, 1.0833rem + 0.1852vw, 1.25rem)
 | 
body-md
 | 16
 | 18
 | Fluid
 | clamp(1rem, 0.9583rem + 0.1852vw, 1.125rem)
 | 
body-sm
 | 14
 | 15
 | Fluid
 | clamp(0.875rem, 0.8542rem + 0.0926vw, 0.9375rem)
 | 
compact-md
 | 14
 | 15
 | Fluid
 | clamp(0.875rem, 0.8542rem + 0.0926vw, 0.9375rem)
 | 
compact-sm
 | 13
 | 14
 | Fluid
 | clamp(0.8125rem, 0.7917rem + 0.0926vw, 0.875rem)
 | 
caption-md
 | 13
 | 13
 | Fixed
 | 0.8125rem
 | 
caption-sm
 | 12
 | 12
 | Fixed
 | 0.75rem
 | 
Still open (SPEC.md §55): the 360px and 1440px viewport bounds, and the exact ratio between levels.

### Rules
Use clamp() only for fluid variants; avoid viewport-only sizing that breaks text zoom.
Keep body text readable on every device; never below 14px.
Define explicit line height and letter spacing for every variant.
Let consumers override any responsive value through tokens.
Validate at 320, 360, 768, 1024 and 1440px, and at 200% browser zoom.

## Component API
Signed off. One small Text primitive: variant sets the look, as sets the element, className overrides anything. There are no semantic wrappers and no treatment props.
<Beautiful typography.]]><

]]><
  Supporting information
]]><]]>< = {
  as?: T;
  variant?: TextVariant;
  className?: string;
} & Omit]]><<, "as">;]]>The exact polymorphism implementation stays open (SPEC.md §55).

### Requirements
Polymorphic rendering through as; native HTML attributes pass through.
Forward refs; work with server-side rendering.
Fully typed variants; className overrides win over variant styles.
No implicit margins or layout assumptions.
Muted, lead and emphasis use className (text-muted-foreground) or semantic HTML (<strong>, <em>), not props.

### Typography components
Beyond Text, v1 candidates are Blockquote, InlineCode, Kbd and PullQuote (SPEC.md §24). Each consumes the same tokens.

## Design tokens and theming
Signed off. Tokens follow Tailwind CSS v4 naming, so they work as theme values and as plain CSS variables. Each variant gets a size, leading and tracking token; four font roles map typefaces onto the hierarchy.
Category
 | Pattern
 | Example
 | 
Size
 | --text-{variant}
 | --text-title-1-lg
 | 
Line height
 | --leading-{variant}
 | --leading-title-1-lg
 | 
Letter spacing
 | --tracking-{variant}
 | --tracking-title-1-lg
 | 
Font roles
 | --font-{role}
 | --font-display, --font-heading, --font-body, --font-mono
 | 
Role mapping: Display variants use --font-display, Title 1–4 use --font-heading, everything else uses --font-body, and code uses --font-mono.

### Customisation levels
Precedence: Component overrides > Theme tokens > Root defaults.
Global: override root tokens for the whole application.
Theme: override tokens within a theme or scoped container.
Component: local class or style overrides on one instance.
Font substitution must work without changing component source.
Colour is not a TypeCN token: muted text uses shadcn's text-muted-foreground, so it follows the project's theme.

### Tailwind CSS v4 integration
TypeCN targets Tailwind v4 while staying usable as plain CSS, with no runtime JavaScript configuration.
Support existing Tailwind projects and let TypeCN styles sit beside utility classes.
Avoid duplicating Tailwind functionality; keep override behaviour predictable.
Document @theme integration where appropriate:
The exact Tailwind token implementation stays open (SPEC.md §55).

## Distribution, compositions and fonts

### shadcn/ui registry
TypeCN ships as source through a shadcn-compatible registry, not as a runtime dependency. Target install experience (needs a configured, published registry namespace):
Registry goals:
Installable typography primitives, with required CSS tokens and dependencies.
Typography components (Blockquote, InlineCode, Kbd, PullQuote) and recipes.
Predictable file placement and installation.
Validated in representative React applications.
Benefits: developers own the source, customise locally, keep their project conventions and take on no mandatory TypeCN runtime dependency.

### Compositions
Reusable arrangements that demonstrate best practice without forcing a layout system.
Composition
 | Parts
 | 
Hero
 | Eyebrow, display heading, supporting paragraph, optional call to action
 | 
Article
 | Title, subtitle, body paragraphs, section headings, captions and metadata
 | 
Dashboard
 | Section headings, metrics and numerical values, labels, supporting descriptions
 | 
Card
 | Title, description, supporting text, metadata
 | 

### Fonts
Four font roles (Display, Heading, Body, Mono) map typefaces onto the hierarchy. v1 ships system font defaults plus 5–8 curated, tested pairings such as Instrument Serif + Geist, and works with any font the developer supplies. A font marketplace or automatic font normalisation is out of scope.

## Accessibility
Accessibility is a release requirement, not a feature.
Preserve correct semantic HTML; keep visual style separate from heading hierarchy.
Respect browser font scaling and zoom; text resizes without clipping or layout breakage.
Readable sizes and appropriate line-height defaults.
Avoid unnecessary truncation and JavaScript-dependent rendering.
Support system font fallback stacks and high-contrast environments.
Validate against: small mobile viewports, desktop displays, 200% browser text zoom, narrow containers, long text, different font families and server-rendered apps.

## Version 1.0 scope
Included in v1.0
 | Deferred beyond v1 (not committed)
 | 
19 foundational variants across nine roles
 | Interactive typography scale generator
 | 
React Text primitive
 | Visual typography editor
 | 
Typography components: Blockquote, InlineCode, Kbd, PullQuote
 | Extensive font pairing library
 | 
Responsive typography rules
 | Automated font pairing recommendations
 | 
CSS design tokens and custom font support
 | Typography template marketplace
 | 
Tailwind CSS v4 integration
 | Advanced theme generation
 | 
shadcn-compatible registry distribution
 | Additional framework adapters
 | 
Accessibility and automated testing
 |  | 
Documentation website, examples and compositions
 |  | 

### Technical architecture
Technology
 | Responsibility
 | 
React
 | Typography components
 | 
TypeScript
 | Component types and public API
 | 
CSS custom properties
 | Design tokens and theming
 | 
Tailwind CSS v4
 | Utility styling integration
 | 
shadcn/ui registry
 | Source distribution
 | 
Next.js
 | Documentation website
 | 
GitHub
 | Repository, issues, collaboration
 | 
CI workflows
 | Testing, linting, release validation
 | 
Boundaries stay as independent as practical: Core (variants, CSS, tokens, Text) · Components (Blockquote, InlineCode, Kbd, PullQuote) · Compositions (demonstrations) · Distribution (registry config, install metadata) · Documentation (API reference, guides, demos).

## Roadmap and OKRs
Objective (Personal Growth): design, develop and publish TypeCN as an open-source typography design system for React, building experience in library architecture, design systems, developer tooling, documentation and maintaining a public project.
#
 | Key result
 | Due
 | Measure of done
 | 
1
 | Scope & Design
 | Nov 2026
 | Hierarchy, component API, responsive scaling rules and tokens defined
 | 
2
 | Core implementation
 | Jan 2027
 | The Text primitive, typography components and tokens, with automated tests for core functionality and accessibility
 | 
3
 | Registry integration & documentation
 | Feb 2027
 | shadcn registry live; interactive docs site with examples, install guides, customisation options
 | 
4
 | Published release
 | Mar 2027
 | Stable, documented v1.0 published; validated in at least two React applications
 | 
5
 | Feedback & iteration
 | Apr 2027
 | Feedback from at least three developers; key usability issues fixed; improvement release published
 | 

## Scope & Design milestone — November 2026
The first milestone defines the system before any implementation; the specification is approved by 30 November.
Deadline
 | Deliverable
 | Status
 | 
11 Nov 2026
 | Finalise typography hierarchy, roles and usage conventions
 | Signed off: 19 variants across nine roles
 | 
18 Nov 2026
 | Define variant-level weights, line heights and letter spacing
 | Signed off
 | 
Later
 | Define variant-level responsive scales (sizes, fluid behaviour, viewport bounds)
 | Deferred
 | 
23 Nov 2026
 | Finalise component API, token naming and override contracts
 | Signed off: <Text> and Tailwind-style tokens
 | 
30 Nov 2026
 | Review and approve the specification for implementation
 | Approved 1 Dec 2026, with responsive sizes deferred
 | 

### Completion criteria
Finalise all 19 typography variants
Define usage guidelines and semantic examples
Complete typography size specifications (deferred with the responsive scale)
Define responsive scaling formulas (deferred)
Finalise TypeScript component interfaces
Define CSS design tokens and defaults
Document theming and customisation behaviour
Validate proposed styles across representative layouts
Resolve outstanding architectural decisions
Approve the specification for implementation

## Decisions to finalise
Decision
 | Direction
 | Status
 | 
Typography hierarchy
 | 19 variants across nine roles
 | Signed off
 | 
Component architecture
 | One Text primitive; no semantic wrappers or treatment props
 | Signed off
 | 
Default primitive element
 | span
 | Signed off
 | 
Token naming
 | --text-*, --leading-*, --tracking-*; font roles --font-display/heading/body/mono
 | Signed off
 | 
Weights, line heights, letter spacing
 | Per-variant values in Weights, line heights and letter spacing
 | Signed off
 | 
Default scale sizes
 | SPEC.md §38 sizes, extended to 19 variants
 | Deferred
 | 
Responsive scaling
 | Fluid by default; captions fixed
 | Deferred
 | 
Viewport bounds
 | 360px → 1440px
 | Deferred
 | 
Font system
 | System defaults plus 5–8 curated pairings; any font supported
 | Proposed
 | 
Customisation
 | Local className, global token overrides, scale and font replacement
 | Proposed
 | 
Registry distribution
 | shadcn-compatible source installation
 | Proposed
 | 
Primitive spacing
 | No implicit margins
 | Proposed
 | 
Scale generator
 | Deferred beyond v1
 | Proposed
 | 

## Success criteria for v1.0
All 19 variants implemented and documented.
The component API gives accessible, semantic, customisable rendering.
Responsive typography behaves predictably across supported viewports.
Styles are configurable through documented design tokens.
Components install successfully via the shadcn registry.
Automated tests cover functionality, customisation and accessibility.
The docs site gives clear installation, API and usage guidance.
Validated in at least two React applications.
No known critical issues open for the stable release.
Long-term direction. TypeCN grows into a typography ecosystem: primitives, typography components, curated compositions, responsive scaling tools, font configurations and recipes. The goal is a typography foundation developers can install, understand, own, customise and extend.

## Status
Approved for implementation on 23 November 2026. Hierarchy, component API, default element, token naming, weights, line heights and letter spacing are signed off. One recorded exception: responsive sizes, fluid behaviour and viewport bounds are deferred, and implementation uses the SPEC.md §38 placeholder sizes until they are defined. Implementation progress, registry availability, docs deployment and release readiness are verified separately.
