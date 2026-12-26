import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "rounded-lg font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "border border-transparent bg-accent text-accent-ink hover:bg-accent/90 focus-visible:outline-accent",
        danger:
          "border-rejected-fg/30 bg-surface text-rejected-fg hover:bg-rejected-bg focus-visible:outline-rejected-fg border",
      },
      size: {
        sm: "px-3 py-1",
        md: "px-4 py-2",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
