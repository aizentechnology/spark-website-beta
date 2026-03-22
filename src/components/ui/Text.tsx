import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextProps {
  as?: "p" | "span" | "div" | "li" | "blockquote";
  size?: "xs" | "sm" | "base" | "lg" | "xl";
  weight?: "normal" | "medium" | "semibold";
  color?: "primary" | "secondary" | "muted" | "inverse" | "accent";
  leading?: "tight" | "snug" | "normal" | "relaxed" | "loose";
  className?: string;
  children: React.ReactNode;
}

const sizeMap: Record<NonNullable<TextProps["size"]>, string> = {
  xs: "text-[length:var(--text-xs)]",
  sm: "text-[length:var(--text-sm)]",
  base: "text-[length:var(--text-base)]",
  lg: "text-[length:var(--text-lg)]",
  xl: "text-[length:var(--text-xl)]",
};

const weightMap: Record<NonNullable<TextProps["weight"]>, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
};

const colorMap: Record<NonNullable<TextProps["color"]>, string> = {
  primary: "text-[var(--color-text-primary)]",
  secondary: "text-[var(--color-text-secondary)]",
  muted: "text-[var(--color-text-muted)]",
  inverse: "text-[var(--color-text-inverse)]",
  accent: "text-[var(--color-text-accent)]",
};

const leadingMap: Record<NonNullable<TextProps["leading"]>, string> = {
  tight: "leading-tight",
  snug: "leading-snug",
  normal: "leading-normal",
  relaxed: "leading-relaxed",
  loose: "leading-loose",
};

export function Text({
  as: Component = "p",
  size = "base",
  weight = "normal",
  color = "secondary",
  leading = "relaxed",
  className,
  children,
}: TextProps) {
  return (
    <Component
      className={cn(
        "font-[family-name:var(--font-body)]",
        sizeMap[size],
        weightMap[weight],
        colorMap[color],
        leadingMap[leading],
        className,
      )}
    >
      {children}
    </Component>
  );
}
