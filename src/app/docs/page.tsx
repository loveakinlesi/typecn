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
      <p>
        Start with{" "}
        <Link className="underline" href="/docs/installation">
          installation
        </Link>
        , then compare the{" "}
        <Link className="underline" href="/docs/scale">
          type scale
        </Link>{" "}
        or try a{" "}
        <Link className="underline" href="/docs/presets">
          preset
        </Link>
        .
      </p>
    </>
  );
}
