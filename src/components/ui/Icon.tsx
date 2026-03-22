import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconProps extends LucideProps {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
}

const sizeMap: Record<NonNullable<IconProps["size"]>, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

export function Icon({
  icon: Component,
  size = "md",
  className,
  strokeWidth = 1.75,
  ...props
}: IconProps) {
  return (
    <Component
      className={cn("shrink-0", className)}
      size={sizeMap[size]}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}
