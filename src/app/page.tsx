import { TypePreview } from "@/components/type-preview";
import { variantNames } from "@/registry/variants";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { INSTALL_COMMAND } from "@/lib/site";
import { Text, type TextVariant } from "@/registry/typecn/text";

const heading = {
  as: "h2",
  variant: "title-3-lg",
  children: "Reading list",
} as const;

const tag = "font-mono text-xs text-muted-foreground";
const wrap = "mx-auto max-w-[1200px] px-5 sm:px-8";

const roles: {
  variant: TextVariant;
  sample: string;
  use: string;
}[] = [
  {
    variant: "display-sm",
    sample: "Display",
    use: "Landing pages and campaign headlines",
  },
  {
    variant: "title-3-lg",
    sample: "Titles",
    use: "Page, section, subsection and card headings",
  },
  {
    variant: "subtitle-lg",
    sample: "Subtitle",
    use: "Supporting headings and intros",
  },
  {
    variant: "body-lg",
    sample: "Body copy for reading at length.",
    use: "Paragraphs and interface copy",
  },
  {
    variant: "compact-md",
    sample: "Updated two hours ago",
    use: "Dense UI and metadata",
  },
  {
    variant: "caption-md",
    sample: "LABELS AND CAPTIONS",
    use: "Labels, descriptions, figure notes",
  },
];

const milestones = [
  {
    when: "Nov 2026 · approved 1 Dec",
    title: "Scope & design",
    body: "Hierarchy, API, tokens, weights",
  },
  {
    when: "Dec 2026 – Jan 2027",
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
    body: "Validate in two React apps",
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
          className={`${wrap} grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:py-20`}
        >
          <div className="flex min-w-0 flex-col items-start gap-6">
            <Text as="h1" variant="display-lg" className="hero-title">
              Beautiful type
              <br />
              for <span className="text-accent">shadcn.</span>
            </Text>
            <Text
              as="p"
              variant="body-lg"
              className="max-w-[43ch] text-muted-foreground"
            >
              Give headings, paragraphs and captions a consistent scale with one
              React component. Install all {variantNames.length} styles directly
              into your project.
            </Text>
            <div
              id="install"
              className="flex w-full items-center gap-2 rounded-lg border border-line bg-sunken p-2 pl-4"
            >
              <code className="min-w-0 grow font-mono text-[13px] [overflow-wrap:anywhere]">
                {INSTALL_COMMAND}
              </code>
              <CopyButton
                value={INSTALL_COMMAND}
                label="Copy install command"
              />
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Text
                as={Link}
                href="/docs/installation"
                variant="compact-md"
                className="inline-flex min-h-12 items-center rounded-lg bg-ink px-5 text-surface hover:bg-accent hover:text-on-accent"
              >
                Get started →
              </Text>
              <Text
                as={Link}
                href="/specimen"
                variant="compact-md"
                className="py-3 underline underline-offset-4 hover:text-accent"
              >
                View specimen
              </Text>
            </div>
          </div>
          <TypePreview />
        </section>
        <section id="variants" className="border-y border-line bg-sunken">
          <div className={`${wrap} py-14 sm:py-20`}>
            <Text as="h2" variant="title-2-lg" className="mb-9">
              The type scale
            </Text>
            {roles.map((r) => (
              <div
                key={r.variant}
                className="grid items-baseline gap-2 border-t border-line py-6 md:grid-cols-[1fr_1fr]"
              >
                <Text as="p" variant={r.variant}>
                  {r.sample}
                </Text>
                <div>
                  <Text as="p" variant="body-sm">
                    {r.use}
                  </Text>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                    {variantNames
                      .filter(
                        (name) =>
                          name.split("-")[0] === r.variant.split("-")[0],
                      )
                      .map((name) => (
                        <Link
                          key={name}
                          className="font-mono text-xs text-accent hover:underline"
                          href={`/specimen#v-${name}`}
                        >
                          {name}
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section
          id="api"
          className={`${wrap} flex scroll-mt-4 flex-wrap items-start gap-12 py-14 sm:py-20`}
        >
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
            <Text as="h2" variant="title-2-lg">
              Style a section heading
            </Text>
            <Text as="p" className="text-muted-foreground">
              Use <code>as</code> to set the HTML element and{" "}
              <code>variant</code> to choose its appearance. This example keeps
              the heading at level two while using a smaller title style.
            </Text>
            <Link
              className="text-accent underline underline-offset-4"
              href="/docs/components/text"
            >
              Read the Text API →
            </Link>
          </div>
          <div className="min-w-0 flex-[1_1_500px] overflow-hidden rounded-xl border border-line">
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
          <div
            className={`${wrap} flex flex-wrap items-start gap-12 py-14 sm:py-20`}
          >
            <div className="min-w-0 flex-[1_1_500px] overflow-hidden rounded-xl border border-line">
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
<Text variant="body-md" className="italic">Hello</Text>`}
              </pre>
            </div>
            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
              <Text as="h2" variant="title-2-lg">
                Make the scale your own.
              </Text>
              <Text as="p" className="text-muted-foreground">
                Every size, leading and tracking value is a Tailwind-style
                --text-*, --leading-* or --tracking-* token, and three font
                roles map your typefaces. Override globally, per theme or per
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

        {/* Roadmap */}
        <section
          id="roadmap"
          className={`${wrap} flex scroll-mt-4 flex-col gap-8 py-14 sm:py-20`}
        >
          <Text as="h2" variant="title-2-lg">
            Roadmap to v1.0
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
