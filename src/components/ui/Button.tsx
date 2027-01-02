import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "key inline-block rounded-lg font-semibold focus-visible:outline-3 focus-visible:outline-offset-6",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-accent-ink hover:bg-[#136b68] focus-visible:outline-accent [--key-edge:var(--color-accent-edge)]",
        brass:
          "bg-brass text-brass-ink hover:bg-[#f6c450] focus-visible:outline-brass [--key-edge:var(--color-brass-edge)]",
        danger:
          "bg-rejected-bg text-rejected-fg hover:bg-[#fae8e6] focus-visible:outline-rejected-fg [--key-edge:#c99a96]",
      },
      size: {
        sm: "px-3 py-1 [--key-depth:3px]",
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
