import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 font-[family-name:var(--font-body)] text-[length:var(--text-xs)] font-semibold",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-bg-subtle)] text-[var(--color-text-secondary)]",
        accent:
          "bg-[var(--color-brand-accent-muted)] text-[var(--color-brand-secondary)]",
        success: "bg-[rgb(14_203_129_/_0.14)] text-[var(--color-success)]",
        info: "bg-[rgb(59_130_246_/_0.14)] text-[var(--color-info)]",
        outline:
          "border border-[var(--color-border-strong)] bg-transparent text-[var(--color-text-secondary)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
