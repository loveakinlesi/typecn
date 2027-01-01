"use client";
import { usePathname } from "next/navigation";
import { Text } from "@/registry/typecn/text";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
const links = [
  ["/docs", "Introduction"],
  ["/docs/installation", "Installation"],
  ["/docs/components/text", "Text"],
  ["/docs/examples", "Examples"],
  ["/docs/presets", "Presets"],
  ["/docs/scale", "Type scale"],
];
export default function Layout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 sm:px-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[190px_minmax(0,1fr)] lg:py-20">
        <nav
          aria-label="Documentation"
          className="flex flex-wrap gap-x-5 gap-y-3 text-muted-foreground lg:sticky lg:top-8 lg:self-start lg:flex-col lg:items-start"
        >
          {links.map(([href, label]) => (
            <Text
              as={Link}
              variant="body-sm"
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="py-1 hover:text-accent aria-[current=page]:font-semibold aria-[current=page]:text-accent"
            >
              {label}
            </Text>
          ))}
        </nav>
        <article className="min-w-0 space-y-7 [overflow-wrap:anywhere]">
          {children}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
