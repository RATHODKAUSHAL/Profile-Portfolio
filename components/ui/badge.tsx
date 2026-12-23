import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// shadcn/ui-style Badge: "accent" for section eyebrows, "outline" for tags.
const variants = {
  accent: "section-label",
  outline: "soft-tag",
} as const;

export function Badge({
  variant = "accent",
  className,
  ...props
}: ComponentPropsWithoutRef<"span"> & { variant?: keyof typeof variants }) {
  return <span className={cn(variants[variant], className)} {...props} />;
}
