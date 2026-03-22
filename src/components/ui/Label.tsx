import * as React from "react";
import { cn } from "@/lib/utils";

export interface LabelProps {
  variant?: "default" | "accent" | "inverse";
  size?: "sm" | "md";
  className?: string;
  children: React.ReactNode;
}

const variantMap: Record<NonNullable<LabelProps["variant"]>, string> = {
  default:
    "border-l-[3px] border-[var(--color-brand-accent)] pl-3 text-[var(--color-text-secondary)]",
  accent:
    "flex items-center gap-2 text-[var(--color-brand-accent)] before:block before:h-2 before:w-2 before:rounded-full before:bg-[var(--color-brand-accent)]",
  inverse:
    "border-l-[3px] border-[var(--color-brand-accent)] pl-3 text-[var(--color-neutral-300)]",
};

const sizeMap: Record<NonNullable<LabelProps["size"]>, string> = {
  sm: "text-[0.6875rem]",
  md: "text-[length:var(--text-xs)]",
};

export function Label({
  variant = "default",
  size = "md",
  className,
  children,
}: LabelProps) {
  return (
    <div
      className={cn(
        "w-fit font-[family-name:var(--font-body)] font-semibold uppercase tracking-[0.15em]",
        variantMap[variant],
        sizeMap[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
