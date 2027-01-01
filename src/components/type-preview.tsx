"use client";

import { useState } from "react";
import { Text, textVariants, type TextVariant } from "@/registry/typecn/text";
import { variants } from "@/registry/variants";
import { CopyButton } from "./copy-button";

export function TypePreview() {
  const [variant, setVariant] = useState<TextVariant>("display-lg");
  const [sample, setSample] = useState("Aa Gg");
  const spec = variants[variant];
  const snippet = `<Text as="p" variant="${variant}" className="max-w-full text-center [overflow-wrap:anywhere]">{${JSON.stringify(sample)}}</Text>`;

  return (
    <section
      aria-label="Live type preview"
      className="proof flex min-w-0 flex-col rounded-2xl px-5 py-4 sm:px-8 sm:py-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Text as="label" htmlFor="variant" variant="compact-md">
          Live preview
        </Text>
        <select
          id="variant"
          className="min-h-11 cursor-pointer rounded-md border border-current/40 bg-transparent px-2 font-mono text-sm"
          value={variant}
          onChange={(event) => setVariant(event.target.value as TextVariant)}
        >
          {textVariants.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      <div className="proof-lines my-5 flex min-h-48 items-center justify-center py-5 sm:min-h-64">
        <Text
          as="p"
          variant={variant}
          className="max-w-full text-center [overflow-wrap:anywhere]"
        >
          {sample}
        </Text>
      </div>
      <div className="flex flex-wrap justify-between gap-2 font-mono text-xs">
        <span>
          {spec.min === spec.max ? spec.min : `${spec.min} → ${spec.max}`}px
        </span>
        <span>Weight {spec.weight}</span>
        <span>Leading {spec.leading}</span>
      </div>
      <div className="mt-5 flex items-center gap-2 border-t border-current/25 pt-4">
        <input
          aria-label="Preview text"
          className="min-w-0 grow rounded-md border border-current/40 bg-transparent p-2.5 placeholder:text-current/70"
          placeholder="Type your own text"
          maxLength={64}
          value={sample}
          onChange={(event) => setSample(event.target.value)}
        />
        <CopyButton value={snippet} label="Copy preview JSX" />
      </div>
    </section>
  );
}
