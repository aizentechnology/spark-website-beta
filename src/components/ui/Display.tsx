import * as React from "react";
import { cn } from "@/lib/utils";

export interface DisplayProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "p";
  size?: "display" | "7xl" | "6xl" | "5xl" | "4xl" | "3xl" | "2xl" | "xl";
  weight?: "normal" | "medium" | "semibold" | "bold" | "extrabold";
  font?: "display" | "body";
  color?: "primary" | "inverse" | "accent" | "muted";
  balance?: boolean;
  className?: string;
  children: React.ReactNode;
}

const sizeMap: Record<NonNullable<DisplayProps["size"]>, string> = {
  display: "text-[length:var(--text-display)] leading-[0.92]",
  "7xl": "text-[length:var(--text-7xl)] leading-[0.95]",
  "6xl": "text-[length:var(--text-6xl)] leading-[0.98]",
  "5xl": "text-[length:var(--text-5xl)] leading-[1.02]",
  "4xl": "text-[length:var(--text-4xl)] leading-[1.08]",
  "3xl": "text-[length:var(--text-3xl)] leading-[1.12]",
  "2xl": "text-[length:var(--text-2xl)] leading-[1.18]",
  xl: "text-[length:var(--text-xl)] leading-[1.24]",
};

const weightMap: Record<NonNullable<DisplayProps["weight"]>, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
};

const fontMap: Record<NonNullable<DisplayProps["font"]>, string> = {
  display: "font-[family-name:var(--font-display)] tracking-[-0.03em]",
  body: "font-[family-name:var(--font-body)] tracking-[-0.02em]",
};

const colorMap: Record<NonNullable<DisplayProps["color"]>, string> = {
  primary: "text-[var(--color-text-primary)]",
  inverse: "text-[var(--color-text-inverse)]",
  accent: "text-[var(--color-text-accent)]",
  muted: "text-[var(--color-text-muted)]",
};

export function Display({
  as: Component = "h2",
  size = "4xl",
  weight = "medium",
  font,
  color = "primary",
  balance = false,
  className,
  children,
}: DisplayProps) {
  const resolvedFont = font ?? (size === "display" ? "display" : "body");

  return (
    <Component
      className={cn(
        sizeMap[size],
        weightMap[weight],
        fontMap[resolvedFont],
        colorMap[color],
        balance && "text-balance",
        className,
      )}
    >
      {children}
    </Component>
  );
}
