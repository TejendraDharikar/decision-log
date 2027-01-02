"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/cn";

type TiltProps = ComponentProps<"div"> & {
  /** Furthest angle, in degrees, reached when the pointer is at an edge */
  max?: number;
};

/** Exposes the mouse position to its children as --tilt-x and --tilt-y angles. */
export function Tilt({ max = 5, className, ...props }: TiltProps) {
  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    element.style.setProperty("--tilt-x", `${(-y * 2 * max).toFixed(2)}deg`);
    element.style.setProperty("--tilt-y", `${(x * 2 * max).toFixed(2)}deg`);
  }

  function rest(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  return (
    <div
      className={cn("tilt", className)}
      onPointerMove={follow}
      onPointerLeave={rest}
      {...props}
    />
  );
}
