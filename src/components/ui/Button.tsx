import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/cn";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[background-color,color,box-shadow,transform] duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

const variants = {
  primary:
    "bg-accent-solid text-accent-foreground shadow-[0_0_0_0_rgba(61,107,255,0)] hover:bg-accent-hover hover:shadow-[0_0_24px_2px_rgba(61,107,255,0.45)]",
  secondary: "border border-border text-foreground hover:border-accent hover:text-accent",
  ghost: "text-foreground/80 hover:text-accent",
} as const;

type Variant = keyof typeof variants;

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler;
  ariaLabel?: string;
}

export function Button({
  children,
  variant = "primary",
  className,
  href,
  target,
  rel,
  type = "button",
  disabled,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
