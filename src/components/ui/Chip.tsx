import type { ComponentProps } from "react";
import type { DecisionStatus } from "@/domain/Decision";
import { cn } from "@/lib/cn";

const statusStyles: Record<DecisionStatus, string> = {
  proposed: "bg-proposed-bg text-proposed-fg",
  approved: "bg-approved-bg text-approved-fg",
  rejected: "bg-rejected-bg text-rejected-fg",
  superseded: "bg-superseded-bg text-superseded-fg",
};

type ChipProps = Omit<ComponentProps<"span">, "children"> & { status: DecisionStatus };

export function Chip({ status, className, ...props }: ChipProps) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold capitalize",
        statusStyles[status],
        className,
      )}
      {...props}
    >
      {status}
    </span>
  );
}
