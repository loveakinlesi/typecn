import { Text } from "@/registry/typecn/text";
import { Intro, Code } from "../shared";
export const metadata = { title: "Presets" };
export default function Presets() {
  return (
    <>
      <Intro title="Presets">
        Use these recipes as starting points. Each pairs an element with a
        variant. Fluid sizes adapt automatically as the viewport changes.
      </Intro>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          hero
        </Text>
        <div>
          <Text as="h2" variant="display-sm">
            The quick brown fox
          </Text>
        </div>
        <Code
          value={
            '<Text as="h2" variant="display-sm">The quick brown fox</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          h1
        </Text>
        <div>
          <Text as="h1" variant="title-1-lg">
            The quick brown fox
          </Text>
        </div>
        <Code
          value={
            '<Text as="h1" variant="title-1-lg">The quick brown fox</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          h2
        </Text>
        <div>
          <Text as="h2" variant="title-2-lg">
            The quick brown fox
          </Text>
        </div>
        <Code
          value={
            '<Text as="h2" variant="title-2-lg">The quick brown fox</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          h3
        </Text>
        <div>
          <Text as="h3" variant="title-3-lg">
            The quick brown fox
          </Text>
        </div>
        <Code
          value={
            '<Text as="h3" variant="title-3-lg">The quick brown fox</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          h4
        </Text>
        <div>
          <Text as="h4" variant="title-4-lg">
            The quick brown fox
          </Text>
        </div>
        <Code
          value={
            '<Text as="h4" variant="title-4-lg">The quick brown fox</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          h5
        </Text>
        <div>
          <Text as="h5" variant="subtitle-lg">
            The quick brown fox
          </Text>
        </div>
        <Code
          value={
            '<Text as="h5" variant="subtitle-lg">The quick brown fox</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          h6
        </Text>
        <div>
          <Text as="h6" variant="subtitle-sm">
            The quick brown fox
          </Text>
        </div>
        <Code
          value={
            '<Text as="h6" variant="subtitle-sm">The quick brown fox</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          body
        </Text>
        <div>
          <Text as="p" variant="body-md">
            The quick brown fox jumps over the lazy dog.
          </Text>
        </div>
        <Code
          value={
            '<Text as="p" variant="body-md">The quick brown fox jumps over the lazy dog.</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          lead
        </Text>
        <div>
          <Text as="p" variant="body-lg">
            A field guide to urban wildlife.
          </Text>
        </div>
        <Code
          value={
            '<Text as="p" variant="body-lg">A field guide to urban wildlife.</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          caption
        </Text>
        <div>
          <Text as="small" variant="caption-md">
            Plate 3. Red fox at dusk.
          </Text>
        </div>
        <Code
          value={
            '<Text as="small" variant="caption-md">Plate 3. Red fox at dusk.</Text>'
          }
        />
      </section>
      <section className="space-y-5 border-t border-line py-6">
        <Text as="h2" variant="compact-md" className="font-mono text-accent">
          label
        </Text>
        <div>
          <Text as="label" htmlFor="email" variant="compact-md">
            Email address
          </Text>
          <input
            id="email"
            type="email"
            className="mt-2 block w-full max-w-sm rounded-md border border-line p-2"
          />
        </div>
        <Code
          value={
            '<Text as="label" htmlFor="email" variant="compact-md">Email address</Text>\n<input id="email" type="email" className="mt-2 block w-full max-w-sm rounded-md border border-line p-2" />'
          }
        />
      </section>
    </>
  );
}
