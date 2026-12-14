import type { ComponentPropsWithRef, ElementType } from "react";

/**
 * TypeCN Text: the typography primitive.
 *
 * `variant` sets the look, `as` sets the element, `className` overrides
 * anything. Variant styles live in `@layer components`, so Tailwind
 * utilities passed through `className` always win.
 */

export const textVariants = [
  "display-lg",
  "display-sm",
  "title-1-lg",
  "title-1-sm",
  "title-2-lg",
  "title-2-sm",
  "title-3-lg",
  "title-3-sm",
  "title-4-lg",
  "title-4-sm",
  "subtitle-lg",
  "subtitle-sm",
  "body-lg",
  "body-md",
  "body-sm",
  "compact-md",
  "compact-sm",
  "caption-md",
  "caption-sm",
] as const;

export type TextVariant = (typeof textVariants)[number];

type TextOwnProps<T extends ElementType> = {
  as?: T;
  variant?: TextVariant;
  className?: string;
};

export type TextProps<T extends ElementType = "span"> = TextOwnProps<T> &
  Omit<ComponentPropsWithRef<T>, keyof TextOwnProps<T>>;

export function Text<T extends ElementType = "span">({
  as,
  variant = "body-md",
  className,
  ...props
}: TextProps<T>) {
  const Component: ElementType = as ?? "span";
  const classes = ["typecn", `typecn-${variant}`, className]
    .filter(Boolean)
    .join(" ");
  return <Component data-variant={variant} className={classes} {...props} />;
}
