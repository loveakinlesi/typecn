import {
  variants,
  variantNames,
  sizeValue,
  VIEWPORT_MIN,
  VIEWPORT_MAX,
} from "@/registry/variants";
import { Text } from "@/registry/typecn/text";
import { Intro } from "../shared";
export const metadata = { title: "Type scale" };
export default function Scale() {
  return (
    <>
      <Intro title="Type scale">
        Compare all {variantNames.length} variants. Fluid sizes scale between{" "}
        {VIEWPORT_MIN}px and {VIEWPORT_MAX}px. Captions keep their size as you
        resize the window.
      </Intro>
      {variantNames.map((name) => {
        const v = variants[name];
        return (
          <section key={name} className="space-y-3 border-t border-line py-5">
            <Text
              as="h2"
              variant="compact-md"
              className="font-mono text-accent"
            >
              {name}
            </Text>
            <Text as="p" variant={name}>
              Aa Gg 019
            </Text>
            <Text as="p" variant="body-sm" className="text-muted-foreground">
              {v.min === v.max ? v.min : v.min + " → " + v.max}px · {v.font} ·
              Weight {v.weight} · Line height {v.leading} · Tracking{" "}
              {v.tracking}
            </Text>
            <code className="text-sm">{sizeValue(v)}</code>
          </section>
        );
      })}
    </>
  );
}
