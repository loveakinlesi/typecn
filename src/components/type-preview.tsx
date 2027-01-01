"use client";

import { useState } from "react";
import { Text, textVariants, type TextVariant } from "@/registry/typecn/text";
import { variants } from "@/registry/variants";
import { CopyButton } from "./copy-button";

const scales = [...new Set(textVariants.map((name) => variants[name].role))];
const sizes = { lg: "Large", md: "Medium", sm: "Small" };

function modifier(name: TextVariant) {
  return name.slice(-2) as keyof typeof sizes;
}

export function TypePreview() {
  const [variant, setVariant] = useState<TextVariant>("display-lg");
  const [sample, setSample] = useState("Aa Gg");
  const spec = variants[variant];
  const options = textVariants.filter(
    (name) => variants[name].role === spec.role,
  );

  function changeScale(role: string) {
    const matches = textVariants.filter((name) => variants[name].role === role);
    const next =
      matches.find((name) => modifier(name) === modifier(variant)) ??
      matches[0];
    if (next) setVariant(next);
  }

  const snippet = `<Text as="p" variant="${variant}" className="max-w-full text-center [overflow-wrap:anywhere]">{${JSON.stringify(sample)}}</Text>`;

  return (
    <section
      aria-label="Live type preview"
      className="proof flex min-w-0 flex-col rounded-2xl px-5 py-4 sm:px-8 sm:py-6"
    >
      <Text as="h2" variant="subtitle-sm">
        Live preview
      </Text>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Text as="label" variant="compact-md" className="grid min-w-0 gap-1.5">
          Scale
          <select
            className="min-h-11 w-full cursor-pointer rounded-md border border-current/40 bg-transparent px-2 text-base"
            value={spec.role}
            onChange={(event) => changeScale(event.target.value)}
          >
            {scales.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
        </Text>
        <Text as="label" variant="compact-md" className="grid min-w-0 gap-1.5">
          Size modifier
          <select
            className="min-h-11 w-full cursor-pointer rounded-md border border-current/40 bg-transparent px-2 text-base"
            value={variant}
            onChange={(event) => setVariant(event.target.value as TextVariant)}
          >
            {options.map((name) => (
              <option key={name} value={name}>
                {sizes[modifier(name)]}
              </option>
            ))}
          </select>
        </Text>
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
