import { Text } from "@/registry/typecn/text";
import Link from "next/link";
import { Intro, Code } from "./shared";
export const metadata = { title: "Introduction" };
export default function Introduction() {
  return (
    <>
      <Intro title="Introduction">
        TypeCN gives you 19 typography variants through one React component.
        Choose a variant for the appearance and an HTML element for the document
        outline.
      </Intro>
      <Code value={'<Text as="h1" variant="title-2-lg">Reading list</Text>'} />
      <Text as="p">
        Start with{" "}
        <Text as={Link} className="underline" href="/docs/installation">
          installation
        </Text>
        , then compare the{" "}
        <Text as={Link} className="underline" href="/docs/scale">
          type scale
        </Text>{" "}
        or try a{" "}
        <Text as={Link} className="underline" href="/docs/presets">
          preset
        </Text>
        .
      </Text>
    </>
  );
}
