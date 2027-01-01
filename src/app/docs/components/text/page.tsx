import { Text } from "@/registry/typecn/text";
import { Intro, Code } from "../../shared";
export const metadata = { title: "Text" };
export default function ComponentPage() {
  return (
    <>
      <Intro title="Text">
        Text renders a span with body-md styling by default. It forwards props
        and refs to the element you choose.
      </Intro>
      {[
        [
          "as",
          "Choose the element that fits the content. Use a paragraph for prose or a heading for a section.",
        ],
        [
          "variant",
          "Select one of the 19 styles on the type scale. Changing the style preserves the element.",
        ],
        [
          "className",
          "Apply Tailwind utilities to override individual styles.",
        ],
      ].map(([name, description]) => (
        <section key={name} className="border-t border-line pt-5">
          <Text as="h2" variant="compact-md" className="font-mono text-accent">
            {name}
          </Text>
          <Text as="p" className="mt-2">
            {description}
          </Text>
        </section>
      ))}
      <Code
        value={
          '<Text as="p" variant="body-lg" className="italic">Editor’s note</Text>'
        }
      />
    </>
  );
}
