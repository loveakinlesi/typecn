import { Text } from "@/registry/typecn/text";
import { Intro, Code } from "../shared";
export const metadata = { title: "Examples" };
export default function Examples() {
  return (
    <>
      <Intro title="Examples">
        Compare each rendered sample with its source. The same typography tokens
        work in plain HTML and React.
      </Intro>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          Tailwind
        </Text>
        <div>
          <h2 className="text-title-2-lg">Dashboard</h2>
        </div>
        <Code value={'<h2 className="text-title-2-lg">Dashboard</h2>'} />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          Variant
        </Text>
        <div>
          <Text as="span" variant="title-3-lg">
            Dashboard
          </Text>
        </div>
        <Code value={'<Text as="span" variant="title-3-lg">Dashboard</Text>'} />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          Semantics
        </Text>
        <div>
          <Text as="h3" variant="title-1-sm">
            Dashboard
          </Text>
        </div>
        <Code value={'<Text as="h3" variant="title-1-sm">Dashboard</Text>'} />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          Responsive
        </Text>
        <div>
          <Text as="h2" variant="title-1-lg">
            Dashboard
          </Text>
        </div>
        <Code value={'<Text as="h2" variant="title-1-lg">Dashboard</Text>'} />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          Override
        </Text>
        <div>
          <Text as="p" variant="body-lg" className="italic">
            Dashboard
          </Text>
        </div>
        <Code
          value={
            '<Text as="p" variant="body-lg" className="italic">Dashboard</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          Link
        </Text>
        <div>
          <Text
            as="a"
            variant="subtitle-lg"
            href="/docs/scale"
            className="underline"
          >
            Explore the scale
          </Text>
        </div>
        <Code
          value={
            '<Text as="a" variant="subtitle-lg" href="/docs/scale" className="underline">Explore the scale</Text>'
          }
        />
      </section>
    </>
  );
}
