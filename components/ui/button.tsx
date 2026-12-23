import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// shadcn/ui-style button API on top of the site's .soft-btn styles.
// Use buttonVariants() for links that should look like buttons.
const variants = {
  default: "soft-btn",
  primary: "soft-btn soft-btn-accent",
  ink: "soft-btn soft-btn-dark",
  ghost:
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900",
} as const;

const sizes = {
  default: "",
  sm: "min-h-9 px-3.5 py-1.5 text-[0.82rem]",
  lg: "min-h-12 px-6 text-[0.95rem]",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonVariants({
  variant = "default",
  size = "default",
  fluid = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fluid?: boolean;
  className?: string;
} = {}) {
  return cn(variants[variant], sizes[size], fluid && "soft-btn-fluid sm:w-auto", className);
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fluid?: boolean;
};

export function Button({ variant, size, fluid, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonVariants({ variant, size, fluid, className })} {...props} />;
}

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fluid?: boolean;
};

export function ButtonLink({ variant, size, fluid, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonVariants({ variant, size, fluid, className })} {...props} />;
}
