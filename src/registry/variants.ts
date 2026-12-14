/**
 * TypeCN variant data: the single source of truth for the 19 foundational
 * variants in TypeCN Specification v0.1.
 *
 * Weights, line heights and letter spacing are signed off.
 * Sizes are the v0.1 placeholder scale (360px → 1440px). They are
 * deferred in the spec and may change: see docs/SPEC-v0.1.md.
 *
 * `scripts/build-registry.ts` generates the CSS and the shadcn registry
 * from this file. Edit values here, then run `pnpm registry:build`.
 */

export type FontRole = "display" | "heading" | "body";

export type VariantSpec = {
  role: string;
  font: FontRole;
  weight: number;
  leading: string;
  tracking: string;
  /** Size at the 360px reference viewport, in px. */
  min: number;
  /** Size at the 1440px reference viewport, in px. */
  max: number;
};

export const VIEWPORT_MIN = 360;
export const VIEWPORT_MAX = 1440;

export const variants = {
  "display-lg": {
    role: "Display",
    font: "display",
    weight: 700,
    leading: "1",
    tracking: "-0.03em",
    min: 48,
    max: 96,
  },
  "display-sm": {
    role: "Display",
    font: "display",
    weight: 700,
    leading: "1.05",
    tracking: "-0.025em",
    min: 40,
    max: 80,
  },
  "title-1-lg": {
    role: "Title 1",
    font: "heading",
    weight: 700,
    leading: "1.1",
    tracking: "-0.02em",
    min: 40,
    max: 72,
  },
  "title-1-sm": {
    role: "Title 1",
    font: "heading",
    weight: 700,
    leading: "1.1",
    tracking: "-0.02em",
    min: 34,
    max: 60,
  },
  "title-2-lg": {
    role: "Title 2",
    font: "heading",
    weight: 600,
    leading: "1.15",
    tracking: "-0.015em",
    min: 32,
    max: 52,
  },
  "title-2-sm": {
    role: "Title 2",
    font: "heading",
    weight: 600,
    leading: "1.15",
    tracking: "-0.015em",
    min: 28,
    max: 44,
  },
  "title-3-lg": {
    role: "Title 3",
    font: "heading",
    weight: 600,
    leading: "1.2",
    tracking: "-0.01em",
    min: 26,
    max: 36,
  },
  "title-3-sm": {
    role: "Title 3",
    font: "heading",
    weight: 600,
    leading: "1.25",
    tracking: "-0.01em",
    min: 22,
    max: 30,
  },
  "title-4-lg": {
    role: "Title 4",
    font: "heading",
    weight: 600,
    leading: "1.25",
    tracking: "-0.005em",
    min: 22,
    max: 28,
  },
  "title-4-sm": {
    role: "Title 4",
    font: "heading",
    weight: 600,
    leading: "1.3",
    tracking: "-0.005em",
    min: 18,
    max: 24,
  },
  "subtitle-lg": {
    role: "Subtitle",
    font: "body",
    weight: 500,
    leading: "1.4",
    tracking: "0em",
    min: 18,
    max: 22,
  },
  "subtitle-sm": {
    role: "Subtitle",
    font: "body",
    weight: 500,
    leading: "1.45",
    tracking: "0em",
    min: 16,
    max: 18,
  },
  "body-lg": {
    role: "Body",
    font: "body",
    weight: 400,
    leading: "1.6",
    tracking: "0em",
    min: 18,
    max: 20,
  },
  "body-md": {
    role: "Body",
    font: "body",
    weight: 400,
    leading: "1.6",
    tracking: "0em",
    min: 16,
    max: 18,
  },
  "body-sm": {
    role: "Body",
    font: "body",
    weight: 400,
    leading: "1.55",
    tracking: "0em",
    min: 14,
    max: 15,
  },
  "compact-md": {
    role: "Compact",
    font: "body",
    weight: 400,
    leading: "1.4",
    tracking: "0em",
    min: 14,
    max: 15,
  },
  "compact-sm": {
    role: "Compact",
    font: "body",
    weight: 400,
    leading: "1.35",
    tracking: "0.005em",
    min: 13,
    max: 14,
  },
  "caption-md": {
    role: "Caption",
    font: "body",
    weight: 500,
    leading: "1.4",
    tracking: "0.01em",
    min: 13,
    max: 13,
  },
  "caption-sm": {
    role: "Caption",
    font: "body",
    weight: 500,
    leading: "1.35",
    tracking: "0.02em",
    min: 12,
    max: 12,
  },
} as const satisfies Record<string, VariantSpec>;

export type VariantName = keyof typeof variants;

export const variantNames = Object.keys(variants) as VariantName[];

const round = (n: number) => Number(n.toFixed(4)).toString();

/** The --text-{variant} value: a rem clamp() when fluid, a fixed rem otherwise. */
export function sizeValue(v: VariantSpec): string {
  if (v.min === v.max) return `${round(v.min / 16)}rem`;
  const slope = (v.max - v.min) / (VIEWPORT_MAX - VIEWPORT_MIN);
  const intercept = v.min - slope * VIEWPORT_MIN;
  return `clamp(${round(v.min / 16)}rem, ${round(intercept / 16)}rem + ${round(
    slope * 100,
  )}vw, ${round(v.max / 16)}rem)`;
}
