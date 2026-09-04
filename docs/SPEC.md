# TypeCN Specification

**Status:** Pre-development product specification
**Version:** 0.1
**Tagline:** **Beautiful typography for shadcn.**

---

# 1. Overview

TypeCN is an open-source typography system and shadcn registry for building beautiful, responsive, production-ready typography.

TypeCN provides developers with carefully designed:

* typography hierarchy
* responsive type scales
* font configurations and pairings
* typography primitives
* typography-specific components
* typography recipes

These are distributed using the shadcn registry model so developers install the implementation directly into their projects.

TypeCN is opinionated about what good typography should look like, but those opinions are starting points rather than restrictions.

The developer owns the resulting code and can modify any TypeCN decision.

The core philosophy is:

> **Opinionated defaults. Developer-owned code.**

And the product promise is:

> **Beautiful typography for shadcn.**

---

# 2. The Problem

Modern frontend developers routinely need to make decisions about:

* font selection
* font pairing
* heading hierarchy
* font sizing
* responsive typography
* line height
* letter spacing
* text measure
* text wrapping
* typography consistency
* font loading
* long-form typography

Frameworks such as Tailwind CSS provide excellent primitives for implementing these decisions, but intentionally do not make the design decisions themselves.

shadcn similarly provides a strong component and registry ecosystem but does not provide a complete, installable typography system for application interfaces.

Developers therefore frequently recreate:

* typography wrappers
* heading styles
* CVA typography variants
* responsive font sizes
* CSS typography variables
* font configurations
* fluid `clamp()` expressions
* font-family mappings

TypeCN exists to provide a high-quality starting opinion for these decisions.

---

# 3. Product Thesis

TypeCN should become:

> **The typography layer for shadcn.**

It should allow a developer to establish a coherent typography system without manually designing one from scratch.

The conceptual model is:

```text
Hierarchy
    ↓
Scale
    ↓
Font
    ↓
Typography
```

These dimensions are related but intentionally separable.

A useful shorthand for the architecture is:

> **One hierarchy. Multiple scales. Any font.**

With one important qualification:

Fonts affect perceived size and therefore may require optical consideration even when the underlying scale remains structurally independent.

---

# 4. Core Ideology

## 4.1 Beautiful by default

Installing TypeCN should immediately produce typography that has been intentionally designed.

A developer should not need to answer every question such as:

* How large should H1 be?
* How much larger should H1 be than H2?
* What line-height should Display use?
* Should large headings have tighter tracking?
* How should headings respond to viewport size?
* How long should body text lines be?
* Which fonts work well together?

TypeCN provides an opinion.

---

## 4.2 Opinionated, not restrictive

TypeCN prescribes the starting point, not the final design.

Developers must always be able to modify TypeCN's decisions.

This includes:

* font size
* line height
* tracking
* weight
* font family
* scale
* individual component styles
* typography tokens
* responsive behaviour

The architecture must never make developers fight TypeCN to customize their own application.

---

## 4.3 Developer-owned code

TypeCN follows the shadcn philosophy:

> **This is your code.**

The lifecycle is:

```text
Discover
   ↓
Install
   ↓
Own
   ↓
Customize
```

TypeCN should avoid becoming a runtime dependency that controls typography from outside the developer's project.

---

## 4.4 Typography first

TypeCN makes decisions about typography.

TypeCN may own:

* typography hierarchy
* typeface
* font roles
* type scale
* font size
* font weight
* line height
* letter spacing
* text measure
* wrapping
* responsiveness
* typography components
* typographic composition examples
* typography recipes

TypeCN should not own:

* buttons
* forms
* navigation
* generic cards
* application layout
* data visualization
* generic UI primitives
* unrelated animation

The boundary rule is:

> **If typography isn't the primary purpose of something, it probably doesn't belong in TypeCN.**

---

## 4.5 Composable

TypeCN's major concepts should remain separable.

```text
Hierarchy
   +
Scale
   +
Font
   +
Components
```

Changing one should not require rewriting the others.

---

## 4.6 Simple implementation

The sophistication of TypeCN should live primarily in its design decisions rather than engineering complexity.

Prefer:

* CSS
* Tailwind
* design tokens
* native browser capabilities
* small React primitives
* source ownership
* composition

Avoid:

* unnecessary runtime JavaScript
* complicated typography DSLs
* giant configurable components
* unnecessary abstractions
* proprietary runtime systems

---

# 5. Type Hierarchy

TypeCN has one canonical visual hierarchy:

```text
Display
H1
H2
H3
Title
Subtitle
Body
Compact
Caption
```

This hierarchy should remain stable across TypeCN scales.

---

# 6. Hierarchy Roles

## 6.1 Display

A presentation level that sits above the normal heading hierarchy. Display
emphasizes expression and impact rather than document structure, and it should
never be required merely because an element is semantically an `<h1>`.

---

## 6.2 H1

Typography for the main title of a complete content context, such as a page,
article, or application screen. It is prominent and authoritative but less
expressive than Display.

---

## 6.3 H2

Typography that anchors a significant group of related content. H2 helps
readers scan the page and understand its principal divisions.

---

## 6.4 H3

A supporting heading that organizes detail beneath a larger section. H3 should
provide orientation while keeping attention on the surrounding content.

---

## 6.5 Title

Typography that names a small, self-contained context. It is appropriate when
text needs heading prominence inside a component but does not belong in the
H1–H3 page structure.

---

## 6.6 Subtitle

A concise description placed near a heading to help readers understand what
follows. Subtitle should feel connected to its heading rather than like an
ordinary paragraph.

---

## 6.7 Body

Typography optimized for the main reading experience. Body should feel natural
across both prose and application interfaces without drawing attention to its
styling.

---

## 6.8 Compact

Text for information-dense interfaces where Body would consume too much space
or carry too much prominence. Use Compact for tables, controls, supporting
descriptions, and condensed layouts.

---

## 6.9 Caption

Text attached to another piece of content to identify, qualify, credit, or
explain it. Typical uses include image captions, source notes, dates, and status
details. Caption must remain readable and accessible despite its reduced visual
prominence.

---

# 7. Visual Hierarchy vs HTML Semantics

TypeCN hierarchy names describe **visual hierarchy**, not HTML semantics.

The HTML element answers:

> What is this content semantically?

The TypeCN variant answers:

> Where does this content sit visually?

These must remain independent.

For example:

```tsx
<Text as="h1" variant="display">
  Beautiful typography.
</Text>
```

Or:

```tsx
<Text as="h2" variant="title">
  Account settings
</Text>
```

A developer should never need to choose semantically incorrect HTML merely to obtain a particular visual style.

---

# 8. Typography Primitive

The core TypeCN primitive is expected to be conceptually similar to:

```tsx
<Text variant="display" />
<Text variant="h1" />
<Text variant="h2" />
<Text variant="h3" />
<Text variant="title" />
<Text variant="subtitle" />
<Text variant="body" />
<Text variant="compact" />
<Text variant="caption" />
```

It should support semantic rendering independently from the visual variant.

For example:

```tsx
<Text as="h2" variant="h1">
  Section heading
</Text>
```

Developers must also be able to override TypeCN locally:

```tsx
<Text
  variant="h1"
  className="font-medium tracking-normal"
>
  Custom heading
</Text>
```

The API should remain intentionally small.

TypeCN should not invent a complex React abstraction merely to render styled text.

---

# 9. Treatments

TypeCN will NOT introduce a complicated secondary "treatment" system for concepts such as:

* muted
* strong
* lead
* emphasis

Many of these can already be expressed naturally through HTML or Tailwind.

For example:

```tsx
<Text
  variant="body"
  className="text-muted-foreground"
>
  Supporting information
</Text>
```

Semantic emphasis should use semantic HTML where appropriate:

```tsx
<strong>Important</strong>
```

Special typographic structures should instead become dedicated typography components where justified.

---

# 10. Type Scales

TypeCN hierarchy and TypeCN scale are separate concepts.

The hierarchy defines:

> **What levels exist?**

The scale defines:

> **What is the visual relationship between those levels?**

The hierarchy remains:

```text
Display
H1
H2
H3
Title
Subtitle
Body
Compact
Caption
```

while different scales change their proportions.

---

# 11. Initial Type Scales

TypeCN v1 should begin with three carefully designed scales.

## Default

A balanced general-purpose typography system.

Intended for:

* normal web applications
* product websites
* SaaS
* general frontend projects

This should represent TypeCN's baseline opinion.

---

## Editorial

A more expressive scale with stronger hierarchy.

Potential characteristics:

* larger Display
* larger H1
* greater contrast between hierarchy levels
* more generous reading typography

Intended for:

* editorial interfaces
* portfolios
* content-heavy websites
* expressive marketing experiences

---

## Compact

A tighter application-oriented scale.

Potential characteristics:

* smaller hierarchy jumps
* reduced heading prominence
* denser interface typography

Intended for:

* dashboards
* internal tools
* SaaS applications
* information-dense interfaces

---

# 12. Scale Design Principles

Type scales must not simply copy familiar Tailwind values.

Each scale should be deliberately designed.

For every hierarchy level, TypeCN must eventually prescribe:

* minimum size
* maximum size
* line height
* letter spacing
* default weight
* wrapping behaviour
* responsive behaviour

The mathematical relationship between levels should be intentional.

However:

> Mathematical consistency does not override optical quality.

Scales must be visually tested.

---

# 13. Fluid Typography

For v1, TypeCN will prescribe **fluid typography by default**.

Where appropriate, hierarchy levels will smoothly interpolate between carefully selected minimum and maximum values using CSS techniques such as `clamp()`.

Conceptually:

```css
--text-h1: clamp(...);
```

TypeCN should not simply reproduce breakpoint-based:

```text
text-4xl
md:text-5xl
lg:text-6xl
```

for every hierarchy level.

Fluid behaviour is part of TypeCN's initial design opinion.

However:

> **A TypeCN scale is not conceptually equivalent to `clamp()`.**

Scale describes hierarchy and proportion.

Fluid typography is the responsive strategy TypeCN chooses for v1.

This distinction must be preserved internally so alternative strategies can be introduced later.

---

# 14. Responsive Strategies — Future

Alternative responsive strategies are explicitly **not part of v1**.

A future TypeCN version may introduce:

```text
Responsive Strategy

Fluid
Breakpoint
Static
```

Fluid would remain TypeCN's recommended/default strategy.

This capability should come significantly later in the roadmap.

No v1 user-facing configuration system should be created for it.

The only current requirement is:

> Do not architect TypeCN so deeply around `clamp()` that other responsive strategies become impossible later.

---

# 15. Font Architecture

Fonts and scales are independent but related.

The conceptual distinction is:

> **Scales are structural. Fonts are optical.**

A scale determines the relationship between hierarchy levels.

A font determines how those relationships visually feel.

---

# 16. Font Roles

TypeCN should avoid creating a separate font-family token for every hierarchy level.

Instead it should use a small number of semantic font roles:

```text
Display
Heading
Body
Mono
```

A font configuration maps typefaces onto those roles.

Example:

```text
Instrument Serif + Geist

Display → Instrument Serif
Heading → Instrument Serif
Body    → Geist
Mono    → Geist Mono
```

Another configuration may simply be:

```text
Geist

Display → Geist
Heading → Geist
Body    → Geist
Mono    → Geist Mono
```

The hierarchy then consumes these roles.

---

# 17. Font Support

TypeCN's architecture should ultimately work with:

* Google Fonts
* `next/font`
* Fontsource
* local fonts
* commercial fonts
* existing project fonts
* variable fonts

However, TypeCN's curated registry presets represent specific tested configurations.

For example:

```bash
npx shadcn@latest add @typecn/instrument-geist
```

means:

> Install TypeCN's curated Instrument Serif + Geist configuration.

It does NOT mean:

> TypeCN only supports these fonts.

The distinction is:

> **TypeCN supports arbitrary fonts. TypeCN presets curate specific fonts.**

---

# 18. Font Pairings

TypeCN should initially provide a small number of exceptionally good pairings rather than a large catalogue of mediocre combinations.

Initial target:

**5–8 curated configurations.**

Each pairing should prescribe:

* display font
* heading font
* body font
* mono font where appropriate
* supported/recommended weights
* variable-font usage where relevant
* recommended TypeCN scales
* any necessary optical considerations

Pairings must be tested rather than generated arbitrarily.

---

# 19. Font Metrics and Optical Scale

Equal CSS font sizes do not necessarily appear equally sized across typefaces.

For example:

```css
font-size: 2rem;
```

can have substantially different visual presence depending on:

* x-height
* cap height
* ascenders
* descenders
* glyph width
* stroke characteristics
* weight
* optical sizing
* font metrics

Therefore TypeCN must not assume that swapping fonts is optically neutral.

However, fonts should NOT completely define their own independent TypeCN scales.

Instead:

> **Scale determines proportion. Font profile may correct optical character.**

---

# 20. Font Profiles

Curated TypeCN font configurations may eventually include a font profile.

A profile can describe:

* role mapping
* recommended scales
* supported scales
* supported weights
* variable font capabilities
* optical characteristics
* optional TypeCN tuning

For example:

```text
Instrument Serif + Geist

Recommended
✓ Editorial
✓ Default

Compatible
○ Compact

Display → Instrument Serif
Heading → Instrument Serif
Body → Geist
Mono → Geist Mono
```

This allows fonts and scales to remain independently composable while acknowledging that some combinations work better than others.

---

# 21. Automatic Font Normalization

Automatic mathematical normalization of arbitrary fonts is NOT a v1 goal.

TypeCN should not initially promise that it can inspect any arbitrary font and mathematically guarantee identical optical sizing.

Possible future techniques may involve:

* font metrics
* `size-adjust`
* metric overrides
* variable font information
* optical sizing metadata

But typography remains partly optical.

TypeCN's initial advantage should be **curation and testing**, not pretending all typographic quality can be mathematically generated.

---

# 22. Typography Tokens

TypeCN should establish a coherent installed token architecture.

Conceptually:

```css
--text-display
--text-h1
--text-h2
--text-h3
--text-title
--text-subtitle
--text-body
--text-compact
--text-caption
```

Associated typography properties may include:

```css
--leading-display
--leading-h1
--leading-h2
...

--tracking-display
--tracking-h1
--tracking-h2
...
```

Font roles:

```css
--font-display
--font-heading
--font-body
--font-mono
```

Exact implementation must be determined against the current Tailwind/shadcn architecture during development.

The important architectural requirement is that typography values should not be scattered as arbitrary hardcoded classes across unrelated components.

---

# 23. Customization

Customization must exist at multiple levels.

## Local override

```tsx
<Text
  variant="h1"
  className="font-medium tracking-normal"
>
  Custom heading
</Text>
```

## System override

Developers should be able to modify what a hierarchy level means globally.

Conceptually:

```css
--text-h1: ...;
--leading-h1: ...;
--tracking-h1: ...;
```

## Scale replacement

A developer should eventually be able to move between:

```text
Default
Editorial
Compact
```

without rewriting application markup.

## Font replacement

Developers should be able to change the font configuration independently from the hierarchy.

---

# 24. Typography Components

Beyond the core `Text` primitive, TypeCN may provide dedicated typography-specific components.

Initial candidates include:

* Blockquote
* InlineCode
* Kbd
* PullQuote

Potential later component:

* DropCap

Components must consume the existing typography system rather than establish unrelated typography values.

---

# 25. Expressive Text Effects

Expressive text effects are NOT part of TypeCN's core product direction.

Examples deliberately excluded from the current scope include:

* TextReveal
* Typewriter
* ScrambleText
* BlurIn
* ShimmerText
* WordReveal

The developer-tools research found this category already well supplied by projects such as Magic UI, Aceternity UI, and Motion Primitives.

Competing directly in this area would dilute TypeCN's positioning.

TypeCN should prioritize systematic typography rather than becoming another animation/component gallery.

---

# 26. Compositions

Complete typography compositions will NOT initially be treated as a major installable product category.

For example, TypeCN should avoid becoming a catalogue of:

```text
Hero01
Hero02
PricingHeader01
ArticleHeader03
```

However, compositions remain extremely useful as **demonstrations**.

Scale and font pages should show typography in realistic contexts such as:

* hero
* editorial article
* SaaS page
* dashboard
* documentation
* cards
* settings page

The distinction is:

> **Compositions as installable product → not currently a priority.**

> **Compositions as visual examples → important.**

---

# 27. Recipes

Recipes form TypeCN's educational/reference layer.

Potential recipes include:

* fluid typography
* responsive type scales
* balanced headings
* pretty text wrapping
* readable prose measure
* responsive measure
* truncation
* multi-line truncation
* variable fonts
* optical sizing
* font fallbacks
* font loading
* heading rhythm

Recipes do not necessarily need to become permanent React components.

They should teach developers how to create excellent typography using modern platform capabilities.

---

# 28. Prose

Long-form prose is a potential future TypeCN product area.

It may eventually provide opinions for:

* paragraphs
* headings
* lists
* links
* blockquotes
* inline code
* code blocks
* tables
* figures
* captions
* reading measure
* vertical rhythm

The goal would be excellent article/documentation typography without requiring developers to heavily fight generic prose defaults.

Prose is not required for the initial TypeCN core.

---

# 29. Registry Philosophy

TypeCN should use the shadcn registry model as its primary distribution mechanism.

Conceptually, developers should eventually be able to install things such as:

```bash
npx shadcn@latest add @typecn/typecn
```

and:

```bash
npx shadcn@latest add @typecn/scale-editorial
```

and:

```bash
npx shadcn@latest add @typecn/instrument-geist
```

Exact commands and registry namespaces must be verified against the current shadcn registry specification during implementation.

The intended experience remains:

```text
Install
   ↓
Source enters project
   ↓
Developer owns source
   ↓
Developer modifies source
```

---

# 30. Registry Architecture

Conceptually, TypeCN may eventually contain:

```text
registry/
├── typecn/
├── scales/
│   ├── default
│   ├── editorial
│   └── compact
├── fonts/
│   ├── geist
│   └── instrument-geist
└── components/
    ├── blockquote
    ├── inline-code
    ├── kbd
    └── pull-quote
```

The exact repository structure remains an implementation decision.

---

# 31. Installation Philosophy

TypeCN should not overwhelm developers with configuration questions during installation.

Avoid experiences such as:

```text
Choose hierarchy...
Choose scale...
Choose responsiveness...
Choose minimum viewport...
Choose maximum viewport...
Choose modular ratio...
Choose interpolation...
Choose tracking...
```

That would turn TypeCN into a configuration generator rather than an opinionated typography system.

Instead:

```bash
shadcn add @typecn/scale-editorial
```

should mean:

> Here is TypeCN's considered opinion of excellent Editorial typography.

Developers can customize it afterward.

---

# 32. Website Philosophy

TypeCN's website should feel more like a **visual typography gallery** than ordinary component documentation.

The primary experience should be:

> **See it → Try it → Install it → Make it yours**

Typography should be demonstrated visually rather than primarily through token tables.

---

# 33. Website Information Architecture

Initial conceptual navigation:

```text
TypeCN

Scales
Fonts
Components
Recipes
Docs
```

This remains subject to refinement.

---

# 34. Scale Pages

Scale pages should show:

* the complete hierarchy
* responsive behaviour
* token values
* realistic content examples
* compatible/recommended fonts
* installation command
* implementation details

They should demonstrate the scale across realistic contexts rather than merely displaying:

```text
H1 — 72px
H2 — 48px
H3 — 36px
```

---

# 35. Font Pages

Font pages should communicate:

* personality
* font roles
* available weights
* recommended scales
* compatible scales
* variable-font capabilities
* realistic examples
* installation

The developer should understand what a pairing feels like before inspecting its implementation.

---

# 36. Playground — Later

An interactive TypeCN playground is a significant future feature but is not required for v1.

The eventual model may allow developers to combine:

```text
Copy
 ×
Hierarchy
 ×
Scale
 ×
Font
```

For example:

```text
Your text:
"Technology should feel human."

Hierarchy:
Display

Scale:
Editorial

Display font:
Instrument Serif

Heading font:
Instrument Serif

Body font:
Geist
```

The preview updates in real time.

Developers may then:

```text
View code
Add to project
```

---

# 37. Arbitrary Font Playground — Later

A later version of the playground may allow developers to choose arbitrary Google Fonts or other supported fonts rather than only curated TypeCN pairings.

For example:

```text
Display
Cormorant Garamond

Heading
Cormorant Garamond

Body
DM Sans

Scale
Editorial
```

TypeCN could then generate compatible project configuration.

Curated TypeCN combinations should remain visibly identified as recommended/tested configurations.

---

# 38. Type Scale Builder — Later

A future TypeCN tool may allow developers to visually design custom scales.

Conceptually:

```text
Hierarchy     Min       Max

Display       48px      96px
H1            40px      72px
H2            32px      52px
H3            26px      36px
Title         22px      28px
Subtitle      18px      22px
Body          16px      18px
Compact       14px      15px
Caption       12px      13px
```

The builder could export a TypeCN-compatible scale.

This is explicitly post-v1.

---

# 39. Advanced Typography — Later

Potential future areas include:

* responsive strategy selection
* variable font axes
* optical sizing
* fallback metrics
* `size-adjust`
* advanced fluid scales
* container-responsive typography
* custom scale generation
* font loading strategies
* OpenType features
* international typography
* advanced prose
* accessibility tooling

These should be driven by actual user demand after TypeCN's core model has been validated.

---

# 40. International Typography

TypeCN should not prematurely claim that one typography system universally serves every writing system.

Future international typography may require separate research and design consideration for writing systems including:

* CJK
* Arabic
* Devanagari
* others

This is not part of v1.

---

# 41. Accessibility

Typography must remain accessible.

TypeCN should consider:

* browser zoom
* user font-size preferences
* minimum readable sizes
* contrast where TypeCN controls presentation
* heading semantics
* reduced cognitive load
* responsive readability
* motion preferences if motion ever appears
* line length
* line height

Fluid typography must be tested rather than assumed to be inherently accessible.

---

# 42. Product Scope

The current TypeCN product areas are:

| Area       | Purpose                                    |
| ---------- | ------------------------------------------ |
| Hierarchy  | Stable visual typography vocabulary        |
| Scales     | Define proportions and responsive sizing   |
| Fonts      | Define typography character and font roles |
| Primitives | Apply hierarchy consistently               |
| Components | Solve typography-specific UI needs         |
| Recipes    | Teach modern typography techniques         |
| Examples   | Demonstrate typography in context          |

Later:

| Area                | Purpose                                |
| ------------------- | -------------------------------------- |
| Playground          | Explore combinations visually          |
| Scale Builder       | Create custom TypeCN-compatible scales |
| Advanced Typography | More sophisticated typography tooling  |
| Prose               | Long-form reading systems              |

---

# 43. Explicit Non-Goals

TypeCN is not:

* a general UI library
* a replacement for shadcn
* a replacement for Tailwind
* a full design system
* a page builder
* a font marketplace
* an animation library
* a generic component gallery
* a mandatory runtime dependency
* a system that prevents developers from modifying installed code

TypeCN should not initially build:

* buttons
* cards
* badges
* forms
* navigation
* complete page sections
* generic layouts
* flashy text-effect collections

---

# 44. Target Users

Research indicates the strongest likely users are:

## Primary

Frontend developers without dedicated designers.

They need sensible typography decisions without manually becoming typography experts.

## Secondary

* indie hackers
* SaaS builders
* design engineers
* frontend architects
* small product teams

## Tertiary

* agencies
* freelancers
* teams repeatedly starting new frontend projects

---

# 45. Validated Market Position

Research conducted before development found:

* recurring recreation of typography primitives
* recurring CVA typography wrappers
* friction around responsive/fluid typography
* friction around font setup
* existing demand for font-pairing tools
* strong fit between typography configuration and the shadcn registry model

It also found:

* animated text effects are already highly supplied
* font pairing alone already has competitors
* pre-built typography layouts have weaker evidence of developer demand

Therefore TypeCN should not compete as a font-pairing registry alone.

Its differentiation is the **coherent relationship between hierarchy, scale, fonts and primitives.**

---

# 46. Positioning

Primary brand positioning remains:

> # TypeCN
>
> **Beautiful typography for shadcn.**

Supporting explanation:

> Opinionated type scales, font pairings, and typography primitives you install, own, and customize.

Architectural shorthand:

> **One hierarchy. Multiple scales. Any font.**

Philosophical shorthand:

> **Opinionated defaults. Developer-owned code.**

---

# 47. Development Philosophy

Prefer boring implementation and sophisticated design.

Use platform capabilities where appropriate:

* `clamp()`
* CSS custom properties
* `text-wrap: balance`
* `text-wrap: pretty`
* `font-variation-settings`
* `font-optical-sizing`
* semantic HTML

Prefer:

```text
CSS over runtime JS
Tokens over scattered constants
Composition over configuration
Source ownership over dependency
Small primitives over frameworks
```

The sophistication should live in the typography decisions.

---

# 48. Contribution Philosophy

Future contributions should answer:

1. Is this primarily about typography?
2. Does it solve a real typography problem?
3. Is it beautiful without customization?
4. Is it responsive?
5. Is it accessible?
6. Is it composable?
7. Is it restrained?
8. Can developers easily change it?
9. Does it strengthen TypeCN's typography system rather than expand TypeCN into generic UI?

If not, it probably does not belong in TypeCN.

---

# 49. Roadmap

## Phase 0 — Typography Specification

**First priority.**

Finalize the canonical hierarchy:

```text
Display
H1
H2
H3
Title
Subtitle
Body
Compact
Caption
```

For every level define:

* exact intended role
* minimum size
* maximum size
* leading
* tracking
* weight
* wrapping
* responsive behaviour

Define:

* hierarchy relationships
* token architecture
* font roles
* accessibility rules

---

## Phase 1 — Default Scale

Design one excellent scale before creating alternatives.

Determine:

* mathematical progression
* optical adjustments
* min/max sizes
* fluid behaviour
* line heights
* tracking
* weights
* wrapping behaviour

Test across:

* small phones
* large phones
* tablets
* laptops
* desktop
* large displays

Test with:

* short headings
* long headings
* paragraphs
* dense UI
* realistic application content

---

## Phase 2 — Core Implementation

Build:

* typography tokens
* `<Text>`
* semantic/visual separation
* local customization
* Default scale implementation

Validate primarily against:

* React
* TypeScript
* Tailwind
* shadcn
* Next.js

---

## Phase 3 — Additional Scales

Create:

* Editorial
* Compact

Each should have a meaningful visual/use-case difference from Default.

Do not create scale variants merely to increase catalogue size.

---

## Phase 4 — Registry

Make TypeCN installable through the shadcn registry model.

Establish:

* registry conventions
* installation behaviour
* scale replacement behaviour
* conflict behaviour
* upgrade philosophy

Test installation into real projects.

---

## Phase 5 — Font Architecture

Build generic support for font roles.

Then create approximately 5–8 curated configurations.

Each should include:

* role mappings
* supported weights
* recommended scales
* compatibility notes
* optical testing

Do not attempt universal automatic font normalization.

---

## Phase 6 — Website

Build the visual discovery experience.

Launch:

* homepage
* scale pages
* font pages
* component pages
* documentation
* installation experience
* realistic typography examples

---

## Phase 7 — Components & Recipes

Initial components:

* Blockquote
* InlineCode
* Kbd
* PullQuote

Initial recipes may cover:

* fluid typography
* balanced headings
* pretty wrapping
* readable measure
* truncation
* variable fonts
* optical sizing
* font fallback

---

## Phase 8 — Beta

Use TypeCN in real projects including:

* SaaS application
* dashboard
* marketing site
* editorial/blog interface
* documentation interface

Recruit external developers to install and use TypeCN.

Validate whether developers understand:

```text
Hierarchy
Scale
Font
```

without explanation.

Use beta findings to change the system before freezing v1.

---

## Phase 9 — TypeCN v1

Target v1:

### Hierarchy

* Display
* H1
* H2
* H3
* Title
* Subtitle
* Body
* Compact
* Caption

### Scales

* Default
* Editorial
* Compact

### Fonts

* approximately 5–8 curated configurations
* custom font support
* font roles
* recommended scale metadata

### Components

* Text
* Blockquote
* InlineCode
* Kbd
* PullQuote

### Platform

* shadcn registry
* documentation
* visual previews
* recipes
* install/copy workflows

---

# 50. Post-v1 Roadmap

Potential order:

```text
TypeCN v1
   ↓
Interactive Playground
   ↓
Arbitrary Font Configuration
   ↓
Custom Scale Builder
   ↓
Responsive Strategies
   ↓
Advanced Font Tooling
   ↓
Advanced Prose
   ↓
International Typography
   ↓
Community Ecosystem
```

This order is intentionally provisional.

Actual user demand should determine post-v1 priorities.

---

# 51. Responsive Strategy — Post-v1

Much later, TypeCN may expose:

```text
Fluid
Breakpoint
Static
```

as selectable responsive strategies.

This is deliberately postponed.

It should not complicate TypeCN's initial mental model.

For v1:

> **TypeCN prescribes fluid typography.**

Developers still own the installed implementation and can modify it manually.

---

# 52. Current Mental Model

The TypeCN model developers initially need to understand should remain:

```text
                  TYPECN

                 HIERARCHY
                     │
                     ▼
                   SCALE
                     │
                     ▼
                    FONT
                     │
                     ▼
                TYPOGRAPHY
```

Not:

```text
Hierarchy
× Scale
× Responsive Strategy
× Font Metrics
× Interpolation
× Breakpoints
× Font Loader
× Optical Correction
× ...
```

Progressive sophistication is important.

Simple things should remain simple.

Advanced controls can appear when users actually need them.

---

# 53. Immediate Next Step

The next task is NOT:

* repository setup
* website design
* registry implementation
* font collection
* component development
* playground development

The immediate task is:

> **Design and validate the TypeCN Default typography system.**

Work should proceed in this order:

```text
1. Finalize hierarchy roles
        ↓
2. Design Default scale
        ↓
3. Test scale optically
        ↓
4. Define leading
        ↓
5. Define tracking
        ↓
6. Define weights
        ↓
7. Define wrapping behaviour
        ↓
8. Define fluid behaviour
        ↓
9. Convert decisions into tokens
        ↓
10. Build <Text>
```

The hierarchy roles in this specification are the starting hypothesis.

The next design exercise should determine the actual Default scale.

---

# 54. TypeCN Principles

The following principles should be treated as the current canonical TypeCN rules.

### Product

> **Beautiful typography for shadcn.**

### Architecture

> **One hierarchy. Multiple scales. Any font.**

### Ownership

> **Opinionated defaults. Developer-owned code.**

### Customization

> **TypeCN prescribes the starting point, not the final design.**

### Typography

> **Scales are structural. Fonts are optical.**

### Scope

> **If typography isn't the primary purpose of something, it probably doesn't belong in TypeCN.**

### Engineering

> **The sophistication should live in the design decisions, not unnecessary engineering complexity.**

### Experience

> **See it → Try it → Install it → Make it yours.**

---

# 55. Current Decision Register

## Agreed

* Name: TypeCN
* Tagline: Beautiful typography for shadcn.
* TypeCN is typography-first.
* TypeCN follows the shadcn source-ownership philosophy.
* TypeCN is opinionated but customizable.
* Canonical hierarchy has nine levels.
* Hierarchy names describe visual hierarchy rather than HTML semantics.
* Semantics and visual appearance remain independent.
* `Compact` is preferred over a generic `Small` hierarchy level.
* Avoid a complicated "treatments" abstraction.
* Type scales are first-class TypeCN concepts.
* Start with Default, Editorial and Compact.
* Default must be designed first.
* TypeCN v1 prescribes fluid typography.
* Alternative responsive strategies come later.
* Font and scale remain conceptually independent.
* Font roles are Display, Heading, Body and Mono.
* Arbitrary fonts should ultimately work.
* TypeCN presets represent curated/tested font configurations.
* Font metrics affect perceived scale.
* Do not attempt universal automatic font normalization in v1.
* Fonts may carry recommendations/optical considerations.
* Expressive text-animation components are outside the core direction.
* Compositions are useful primarily as demonstrations rather than an initial installable product category.
* Recipes belong in TypeCN.
* Playground comes later.
* Custom scale builder comes later.
* Responsive strategy selection comes much later.
* TypeCN should remain technically simple.
* The Default typography specification is the next task.

## Not Yet Decided

The following remain open and should NOT accidentally become permanent implementation decisions:

* exact Default scale sizes
* exact scale ratio/progression
* exact `clamp()` formulas
* exact viewport bounds
* exact line heights
* exact tracking values
* exact default weights
* exact wrapping rules per hierarchy level
* exact Tailwind token implementation
* exact React polymorphism implementation
* exact registry namespace/commands
* exact repository architecture
* exact first font pairings
* exact optical adjustment mechanism
* exact font installation strategy across frameworks
* whether a dedicated Display scale is eventually necessary
* final website information architecture
* whether Prose belongs in v1.x or later
* contribution mechanics
* upgrade/versioning behaviour
* custom scale import/export format

These questions should be resolved deliberately rather than implicitly while coding.
