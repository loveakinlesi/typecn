import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Text } from "@/registry/typecn/text";
import {
  VIEWPORT_MAX,
  VIEWPORT_MIN,
  sizeValue,
  variantNames,
  variants,
} from "@/registry/variants";

export const metadata: Metadata = {
  title: "Specimen",
  description: "All 19 TypeCN variants with their tokens and values.",
};

const fontToken = {
  display: "--font-display",
  heading: "--font-heading",
  body: "--font-body",
};

export default function SpecimenPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-12 px-5 py-20 sm:px-8">
        <div className="flex max-w-[64ch] flex-col gap-4">
          <Text as="p" variant="caption-sm" className="uppercase text-accent">
            Specimen · Specification v0.1
          </Text>
          <Text as="h1" variant="title-1-lg">
            Every variant, live.
          </Text>
          <Text as="p" className="text-muted-foreground">
            Each row renders with the installed tokens. Resize the window: fluid
            variants scale between {VIEWPORT_MIN}px and {VIEWPORT_MAX}px, and
            captions stay fixed. Weights, line heights and tracking are signed
            off; sizes are the v0.1 placeholder scale.
          </Text>
        </div>

        <div className="flex flex-col">
          {variantNames.map((name) => {
            const v = variants[name];
            return (
              <section
                key={name}
                aria-labelledby={`v-${name}`}
                className="grid gap-x-8 gap-y-3 border-t border-line py-6 md:grid-cols-[220px_1fr]"
              >
                <dl className="m-0 grid grid-cols-[auto_1fr] content-start gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                  <dt className="sr-only">Variant</dt>
                  <dd
                    id={`v-${name}`}
                    className="col-span-2 m-0 text-sm font-medium text-accent"
                  >
                    {name}
                  </dd>
                  <dt>role</dt>
                  <dd className="m-0">{v.role}</dd>
                  <dt>size</dt>
                  <dd className="m-0">
                    {v.min === v.max
                      ? `${v.min}px fixed`
                      : `${v.min} → ${v.max}px`}
                  </dd>
                  <dt>weight</dt>
                  <dd className="m-0">{v.weight}</dd>
                  <dt>leading</dt>
                  <dd className="m-0">{v.leading}</dd>
                  <dt>tracking</dt>
                  <dd className="m-0">{v.tracking}</dd>
                  <dt>font</dt>
                  <dd className="m-0">{fontToken[v.font]}</dd>
                </dl>
                <div className="flex min-w-0 flex-col gap-2">
                  <Text as="p" variant={name} className="break-words">
                    {v.min >= 26
                      ? "Beautiful typography for shadcn"
                      : "The heading level follows the outline; the variant follows the design. Typography should be systematic by default, expressive when needed."}
                  </Text>
                  <code className="overflow-x-auto font-mono text-xs whitespace-nowrap text-muted-foreground">
                    --text-{name}: {sizeValue(v)}
                  </code>
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
