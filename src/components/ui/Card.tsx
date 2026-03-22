import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva(
  "transition-spark rounded-[var(--radius-2xl)] border border-[var(--color-border-default)]",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-neutral-0)] shadow-[var(--shadow-sm)]",
        elevated: "bg-[var(--color-neutral-0)] shadow-[var(--shadow-lg)]",
        outlined:
          "border-[1.5px] border-[var(--color-border-strong)] bg-transparent",
        dark:
          "border-[rgb(255_255_255_/_0.08)] bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)] shadow-[var(--shadow-lg)]",
      },
      padding: {
        sm: "p-5",
        md: "p-6",
        lg: "p-8",
      },
      hover: {
        true: "hover:-translate-y-1 hover:shadow-[var(--shadow-xl)]",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "md",
      hover: false,
    },
  },
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export function Card({
  className,
  variant,
  padding,
  hover,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(cardVariants({ variant, padding, hover }), className)}
      {...props}
    />
  );
}
