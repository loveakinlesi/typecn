import { Text } from "@/registry/typecn/text";
import Link from "next/link";
import { GITHUB_URL } from "@/lib/site";

const navLinks = [
  { href: "/docs", label: "Docs" },
  { href: "/#variants", label: "Variants" },
  { href: "/#api", label: "API" },
  { href: "/#tokens", label: "Tokens" },
  { href: "/specimen", label: "Specimen" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 sm:px-8"
      >
        <Text
          as={Link}
          variant="subtitle-lg"
          href="/"
          className="flex items-center gap-2.5 font-[family-name:var(--font-display)] font-bold tracking-[-0.02em] text-ink no-underline"
        >
          <span
            aria-hidden="true"
            className="inline-flex size-8 items-center justify-center rounded-lg bg-accent text-[17px] text-on-accent"
          >
            Aa
          </span>
          TypeCN
        </Text>
        <div className="order-last flex w-full flex-wrap gap-x-3 gap-y-2 sm:gap-x-5 lg:order-none lg:w-auto lg:grow">
          {navLinks.map((l) => (
            <Text
              as={Link}
              variant="body-sm"
              key={l.href}
              href={l.href}
              className="text-muted-foreground no-underline hover:text-ink"
            >
              {l.label}
            </Text>
          ))}
        </div>
        <Text
          as="a"
          variant="body-sm"
          href={GITHUB_URL}
          className="ml-auto inline-flex min-h-11 items-center rounded-lg border border-line px-4 font-medium text-ink no-underline hover:border-ink"
        >
          GitHub
        </Text>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-5 py-8 text-muted-foreground sm:px-8">
        <Text
          as={Link}
          href="/#roadmap"
          variant="body-sm"
          className="hover:text-accent"
        >
          Roadmap
        </Text>
        <Text variant="body-sm">TypeCN · Beautiful typography for shadcn</Text>
        <Text
          as="a"
          variant="body-sm"
          href={GITHUB_URL}
          className="text-muted-foreground hover:text-ink"
        >
          github.com/loveakinlesi/typecn
        </Text>
      </div>
    </footer>
  );
}
