import { variants, variantNames, sizeValue } from "@/registry/variants";
import { Text } from "@/registry/typecn/text";
import { Intro } from "../shared";
export const metadata = { title: "Type scale" };
export default function Scale() {
  return (
    <>
      <Intro title="Type scale">
        Compare all 19 variants. Sizes interpolate between 360px and 1440px
        viewport widths. Resize the window to see the samples change.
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
