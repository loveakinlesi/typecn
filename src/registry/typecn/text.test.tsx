import { readFileSync } from "node:fs";
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { variantNames, variants, sizeValue } from "../variants";
import { Text, textVariants } from "./text";

describe("Text", () => {
  it("renders a span with body-md by default", () => {
    render(<Text>Hello</Text>);
    const el = screen.getByText("Hello");
    expect(el.tagName).toBe("SPAN");
    expect(el.className).toBe("typecn typecn-body-md");
  });

  it("keeps semantics independent from the variant", () => {
    render(
      <Text as="h2" variant="title-3-lg">
        Section heading
      </Text>,
    );
    const el = screen.getByRole("heading", { level: 2 });
    expect(el).toHaveProperty("className", "typecn typecn-title-3-lg");
  });

  it("appends className and passes native attributes and refs", () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <Text as="label" htmlFor="x" ref={ref} className="text-muted-foreground">
        Name
      </Text>,
    );
    const el = screen.getByText("Name");
    expect(el.getAttribute("for")).toBe("x");
    expect(el.className).toBe("typecn typecn-body-md text-muted-foreground");
    expect(ref.current).toBe(el);
  });
});

describe("variants", () => {
  it("Text exposes exactly the 19 spec variants", () => {
    expect([...textVariants]).toEqual(variantNames);
    expect(variantNames).toHaveLength(19);
  });

  it("generated CSS is up to date with the variant data", () => {
    const css = readFileSync("src/registry/typecn/typecn.css", "utf8");
    for (const name of variantNames) {
      expect(css).toContain(`--text-${name}: ${sizeValue(variants[name])};`);
      expect(css).toContain(`.typecn-${name} {`);
    }
  });

  it("ships the website component and its typography settings in the registry", () => {
    const item = JSON.parse(readFileSync("public/r/text.json", "utf8"));
    expect(item.files[0].content).toBe(
      readFileSync("src/registry/typecn/text.tsx", "utf8"),
    );
    for (const name of variantNames) {
      const v = variants[name];
      const key = `text-${name}`;
      expect(item.cssVars.theme).toMatchObject({
        [key]: sizeValue(v),
        [`${key}--line-height`]: v.leading,
        [`${key}--letter-spacing`]: v.tracking,
        [`${key}--font-weight`]: String(v.weight),
      });
    }
  });

  it("matches the v0.1 clamp() formulas", () => {
    expect(sizeValue(variants["display-lg"])).toBe(
      "clamp(3rem, 2rem + 4.4444vw, 6rem)",
    );
    expect(sizeValue(variants["body-sm"])).toBe(
      "clamp(0.875rem, 0.8542rem + 0.0926vw, 0.9375rem)",
    );
    expect(sizeValue(variants["caption-sm"])).toBe("0.75rem");
  });

  it("keeps reading text at or above 14px", () => {
    for (const name of ["body-lg", "body-md", "body-sm"] as const) {
      expect(variants[name].min).toBeGreaterThanOrEqual(14);
    }
  });
});
