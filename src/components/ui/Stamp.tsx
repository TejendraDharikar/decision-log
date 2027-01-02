import type { DecisionStatus } from "@/domain/Decision";
import { cn } from "@/lib/cn";

const inks: Record<DecisionStatus, string> = {
  proposed: "text-proposed-fg",
  approved: "text-approved-fg",
  rejected: "text-rejected-fg",
  superseded: "text-superseded-fg",
};

/** The decision's status as a rubber stamp. Reviewed decisions slam onto the card. */
export function Stamp({ status }: { status: DecisionStatus }) {
  return (
    <span
      key={status}
      data-slam={status !== "proposed"}
      className={cn(
        "stamp font-display inline-block shrink-0 rounded-md border-4 border-current px-3 py-0.5 text-2xl font-bold uppercase sm:text-3xl",
        inks[status],
      )}
    >
      {status}
    </span>
  );
}
