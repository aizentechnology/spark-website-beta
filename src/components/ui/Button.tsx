import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "transition-spark relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-[var(--radius-lg)] font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold outline-none disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-brand-accent)] text-[var(--color-text-inverse)] shadow-[var(--shadow-md)] hover:bg-[var(--color-brand-accent-hover)] focus-visible:shadow-[var(--shadow-glow-accent)]",
        secondary:
          "bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)] shadow-[var(--shadow-md)] hover:bg-[var(--color-brand-secondary)] focus-visible:shadow-[var(--shadow-glow-brand)]",
        ghost:
          "bg-transparent text-[var(--color-brand-primary)] after:absolute after:bottom-0 after:left-4 after:h-[2px] after:w-[calc(100%-2rem)] after:origin-left after:scale-x-0 after:bg-[var(--color-brand-accent)] after:transition-transform after:duration-300 hover:after:scale-x-100",
        outline:
          "border-[1.5px] border-[var(--color-brand-primary)] bg-transparent text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary)] hover:text-[var(--color-text-inverse)] focus-visible:shadow-[var(--shadow-glow-brand)]",
        destructive:
          "bg-[var(--color-error)] text-[var(--color-text-inverse)] shadow-[var(--shadow-md)] hover:bg-[#cb3030] focus-visible:shadow-[0_0_0_3px_rgb(229_62_62_/_0.25)]",
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-7 text-[length:var(--text-base)]",
        icon: "h-12 w-12 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

function Spinner() {
  return (
    <span
      className="inline-flex h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
      aria-hidden="true"
    />
  );
}

function ButtonInner({
  children,
  loading,
  leftIcon,
  rightIcon,
}: Pick<ButtonProps, "children" | "loading" | "leftIcon" | "rightIcon">) {
  return (
    <>
      {loading ? (
        <span className="inline-flex min-w-4 items-center justify-center">
          <Spinner />
        </span>
      ) : leftIcon ? (
        <span className="inline-flex min-w-4 items-center justify-center">
          {leftIcon}
        </span>
      ) : null}
      <span className="inline-flex items-center">{children}</span>
      {rightIcon ? (
        <span className="inline-flex min-w-4 items-center justify-center">
          {rightIcon}
        </span>
      ) : null}
    </>
  );
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (asChild) {
    const child = React.Children.only(children) as React.ReactElement<
      Record<string, unknown>
    >;

    return React.cloneElement(child, {
      ...(props as Record<string, unknown>),
      className: cn(classes, child.props.className as string | undefined),
      "aria-busy": loading || undefined,
      "data-loading": loading ? "" : undefined,
      children: (
        <ButtonInner loading={loading} leftIcon={leftIcon} rightIcon={rightIcon}>
          {child.props.children as React.ReactNode}
        </ButtonInner>
      ),
    });
  }

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      type={type}
      aria-busy={loading || undefined}
      data-loading={loading ? "" : undefined}
      {...props}
    >
      <ButtonInner loading={loading} leftIcon={leftIcon} rightIcon={rightIcon}>
        {children}
      </ButtonInner>
    </button>
  );
}
