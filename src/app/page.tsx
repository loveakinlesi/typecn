import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { INSTALL_COMMAND } from "@/lib/site";
import { Text, type TextVariant } from "@/registry/typecn/text";

const heading = {
  as: "h2",
  variant: "title-3-lg",
  children: "Section heading",
} as const;

const tag = "font-mono text-xs text-muted-foreground";
const wrap = "mx-auto max-w-[1200px] px-5 sm:px-8";

const specimen: { variant: TextVariant; label: string; sample: string }[] = [
  {
    variant: "title-1-lg",
    label: "title-1-lg · 40 → 72px",
    sample: "Aa Gg 019",
  },
  {
    variant: "title-3-lg",
    label: "title-3-lg · 26 → 36px",
    sample: "Semantic independence",
  },
  {
    variant: "body-md",
    label: "body-md · 16 → 18px",
    sample:
      "The heading level follows the outline; the variant follows the design.",
  },
];

const roles: {
  names: string;
  variant: TextVariant;
  sample: string;
  use: string;
}[] = [
  {
    names: "display-lg · display-sm",
    variant: "title-2-sm",
    sample: "Display",
    use: "Hero and campaign moments",
  },
  {
    names: "title-1 … title-4 · lg / sm",
    variant: "title-3-lg",
    sample: "Titles",
    use: "Page, section, subsection and card headings",
  },
  {
    names: "subtitle-lg · subtitle-sm",
    variant: "subtitle-lg",
    sample: "Subtitle",
    use: "Supporting headings and intros",
  },
  {
    names: "body-lg · body-md · body-sm",
    variant: "body-lg",
    sample: "Body copy for reading at length.",
    use: "Paragraphs and interface copy",
  },
  {
    names: "compact-md · compact-sm",
    variant: "compact-md",
    sample: "Updated 2h ago · 19 variants",
    use: "Dense UI and metadata",
  },
  {
    names: "caption-md · caption-sm",
    variant: "caption-md",
    sample: "LABELS AND CAPTIONS",
    use: "Labels, descriptions, figure notes",
  },
];

const features = [
  {
    title: "Fluid by default",
    body: "Sizes scale with CSS clamp() in rem between 360 and 1440px, so browser zoom keeps working.",
  },
  {
    title: "Accessible",
    body: "Semantic HTML stays yours. Reading text sits at 1.55–1.6 line height, never below 14px.",
  },
  {
    title: "Tailwind v4 ready",
    body: "Tokens live in @theme, so text-title-1-lg works as a utility and as a plain CSS variable.",
  },
  {
    title: "Developer-owned",
    body: "Installed as source through the shadcn registry. No runtime dependency to fight.",
  },
];

const milestones = [
  {
    when: "Nov 2026 · approved 1 Dec",
    title: "Scope & design",
    body: "Hierarchy, API, tokens, weights",
  },
  {
    when: "Dec 2026 – Jan 2027 · now",
    title: "Core implementation",
    body: "Tokens, Text, responsive scale, tests",
    current: true,
  },
  {
    when: "Feb 2027",
    title: "Registry & docs",
    body: "shadcn registry, docs site",
  },
  {
    when: "Mar 2027",
    title: "v1.0 release",
    body: "Validated in 2+ React apps",
  },
  {
    when: "Apr 2027",
    title: "Feedback & iteration",
    body: "Improvement release",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Hero */}
        <section
          className={`${wrap} flex flex-wrap items-center gap-16 pt-20 pb-20 sm:pt-24`}
        >
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
            <Text as="p" variant="caption-sm" className="uppercase text-accent">
              Open source · shadcn/ui registry · React
            </Text>
            <Text as="h1" variant="display-sm">
              Typography your React app can own.
            </Text>
            <Text
              as="p"
              variant="subtitle-sm"
              className="max-w-[46ch] font-normal text-muted-foreground"
            >
              Nineteen variants, one small Text primitive and Tailwind-ready
              tokens, installed into your project as source. Systematic by
              default, expressive when needed.
            </Text>
            <div
              id="install"
              className="flex max-w-[640px] items-center gap-3 rounded-lg border border-line bg-sunken py-1.5 pr-1.5 pl-4"
            >
              <code className="grow overflow-x-auto font-mono text-sm whitespace-nowrap text-ink">
                <span className="text-muted-foreground">$ </span>
                {INSTALL_COMMAND}
              </code>
              <CopyButton
                value={INSTALL_COMMAND}
                label="Copy install command"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#variants"
                className="inline-flex min-h-12 items-center rounded-lg bg-accent px-5.5 font-semibold text-on-accent no-underline hover:opacity-90"
              >
                Explore the variants
              </Link>
              <Link
                href="/specimen"
                className="inline-flex min-h-12 items-center rounded-lg border border-line px-5.5 font-medium text-ink no-underline hover:border-ink"
              >
                Full specimen
              </Link>
            </div>
            <Text as="p" variant="compact-sm" className="text-muted-foreground">
              Spec approved 1 Dec 2026 · v1.0 targeted for March 2027
            </Text>
          </div>

          <div
            role="group"
            aria-label="Type specimen"
            className="flex min-w-0 flex-[1_1_380px] flex-col gap-1 rounded-2xl border border-line bg-sunken p-7"
          >
            <div className="flex items-baseline justify-between border-b border-line pb-3">
              <span className={tag}>specimen</span>
              <span className={tag}>360 → 1440px</span>
            </div>
            {specimen.map((s, i) => (
              <div
                key={s.variant}
                className={i === 0 ? "pt-3.5 pb-1.5" : "py-1.5"}
              >
                <span
                  className={`font-mono text-xs ${i === 0 ? "text-accent" : "text-muted-foreground"}`}
                >
                  {s.label}
                </span>
                <Text as="p" variant={s.variant}>
                  {s.sample}
                </Text>
              </div>
            ))}
            <div className="py-1.5">
              <span className={tag}>caption-md · 13px</span>
              <Text
                as="p"
                variant="caption-md"
                className="text-muted-foreground"
              >
                Fig. 1 — Fluid between two reference viewports.
              </Text>
            </div>
          </div>
        </section>

        {/* Variants */}
        <section
          id="variants"
          className="scroll-mt-4 border-t border-line bg-sunken"
        >
          <div className={`${wrap} flex flex-col gap-10 py-22`}>
            <div className="flex max-w-[60ch] flex-col gap-3">
              <Text as="h2" variant="title-2-lg">
                19 variants. Nine roles. One naming rule.
              </Text>
              <Text as="p" className="text-muted-foreground">
                Every variant is {"{role}-{size}"}, so autocomplete finds it and
                nobody argues about what “heading small” means.
              </Text>
            </div>
            <div className="flex flex-wrap gap-4">
              {roles.map((r) => (
                <div
                  key={r.names}
                  className="flex min-w-0 flex-[1_1_300px] flex-col gap-2 rounded-xl border border-line bg-surface p-6"
                >
                  <span className="font-mono text-xs text-accent">
                    {r.names}
                  </span>
                  <Text as="p" variant={r.variant}>
                    {r.sample}
                  </Text>
                  <Text variant="body-sm" className="text-muted-foreground">
                    {r.use}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* API */}
        <section
          id="api"
          className={`${wrap} flex scroll-mt-4 flex-wrap items-start gap-12 py-22`}
        >
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
            <Text as="h2" variant="title-2-lg">
              Semantics and style, decoupled.
            </Text>
            <Text as="p" className="text-muted-foreground">
              Pick the element your document outline needs with as. Pick the
              look with variant. Screen readers get the right structure;
              designers get the right size.
            </Text>
            <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-normal">
              <li>Polymorphic, ref-forwarding, SSR-safe</li>
              <li>No implicit margins: layout stays yours</li>
              <li>One Text primitive: override anything with className</li>
            </ul>
          </div>
          <div className="min-w-0 flex-[999_1_520px] overflow-hidden rounded-xl border border-line">
            <pre className="m-0 overflow-x-auto bg-ink p-6 font-mono text-sm leading-[1.7] text-surface">
              {`<Text as="${heading.as}" variant="${heading.variant}">
  ${heading.children}
</Text>`}
            </pre>
            <div className="flex flex-col gap-2 bg-surface p-6">
              <span className={tag}>
                renders &lt;{heading.as}&gt; · looks like {heading.variant}
              </span>
              <Text {...heading} />
            </div>
          </div>
        </section>

        {/* Tokens */}
        <section id="tokens" className="scroll-mt-4 border-t border-line">
          <div className={`${wrap} flex flex-wrap items-start gap-12 py-22`}>
            <div className="min-w-0 flex-[999_1_520px] overflow-hidden rounded-xl border border-line">
              <pre className="m-0 overflow-x-auto bg-sunken p-6 font-mono text-sm leading-[1.7]">
                <span className="text-muted-foreground">
                  {"/* 1 · global */"}
                </span>
                {`
:root {
  --font-body: "Inter", system-ui, sans-serif;
}
`}
                <span className="text-muted-foreground">
                  {"/* 2 · theme */"}
                </span>
                {`
.marketing {
  --text-display-lg: clamp(3rem, 1.5rem + 6vw, 7rem);
}
`}
                <span className="text-muted-foreground">
                  {"/* 3 · component */"}
                </span>
                {`
<Text variant="body-md" className="text-muted-foreground max-w-prose" />`}
              </pre>
            </div>
            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
              <Text as="h2" variant="title-2-lg">
                Re-theme with tokens, not forks.
              </Text>
              <Text as="p" className="text-muted-foreground">
                Every size, leading and tracking value is a Tailwind-style
                --text-*, --leading-* or --tracking-* token, and four font roles
                map your typefaces. Override globally, per theme or per
                instance: component beats theme beats root.
              </Text>
              <Text
                as="p"
                variant="caption-md"
                className="text-muted-foreground"
              >
                This page maps Space Grotesk and Inter onto the font roles with
                token overrides.
              </Text>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-line bg-sunken">
          <div className={`${wrap} flex flex-wrap gap-8 py-18`}>
            {features.map((f) => (
              <div
                key={f.title}
                className="flex min-w-0 flex-[1_1_220px] flex-col gap-2"
              >
                <Text as="h3" variant="title-4-sm">
                  {f.title}
                </Text>
                <Text
                  as="p"
                  variant="body-sm"
                  className="text-muted-foreground"
                >
                  {f.body}
                </Text>
              </div>
            ))}
          </div>
        </section>

        {/* Roadmap */}
        <section
          id="roadmap"
          className={`${wrap} flex scroll-mt-4 flex-col gap-8 py-22`}
        >
          <Text as="h2" variant="title-2-lg">
            On the way to v1.0
          </Text>
          <ol className="m-0 flex list-none flex-wrap gap-4 p-0">
            {milestones.map((m) => (
              <li
                key={m.title}
                className={`flex min-w-0 flex-[1_1_180px] flex-col gap-1 border-t-[3px] pt-4 ${m.current ? "border-accent" : "border-line"}`}
              >
                <span
                  className={`text-[13px] ${m.current ? "font-semibold text-accent" : "text-muted-foreground"}`}
                >
                  {m.when}
                </span>
                <Text variant="subtitle-sm">{m.title}</Text>
                <Text variant="body-sm" className="text-muted-foreground">
                  {m.body}
                </Text>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
