import Link from "next/link";
import { useCases } from "@/composition-root";
import { buttonVariants } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { DECISION_STATUSES, isDecisionStatus } from "@/domain/Decision";
import { cn } from "@/lib/cn";

export default async function DecisionsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const { status: requested } = await searchParams;
  const status = isDecisionStatus(requested) ? requested : undefined;
  const decisions = await useCases.listDecisions.execute({ status });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">Decisions</h1>
        <Link href="/decisions/new" className={buttonVariants()}>
          Propose decision
        </Link>
      </div>
      <nav aria-label="Filter by status" className="mb-4 flex flex-wrap gap-2 text-sm">
        {[undefined, ...DECISION_STATUSES].map((option) => (
          <Link
            key={option ?? "all"}
            href={option ? `/decisions?status=${option}` : "/decisions"}
            aria-current={option === status ? "page" : undefined}
            className={cn(
              "border-line bg-surface hover:border-accent focus-visible:outline-accent rounded-full border px-3 py-1 capitalize transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2",
              option === status && "border-accent bg-accent text-accent-ink",
            )}
          >
            {option ?? "all"}
          </Link>
        ))}
      </nav>
      {decisions.length === 0 ? (
        <p className="text-muted text-sm">
          {status ? `No ${status} decisions.` : "No decisions yet."}
        </p>
      ) : (
        <ul className="space-y-2">
          {decisions.map((d) => (
            <li key={d.id}>
              <Link
                href={`/decisions/${d.id}`}
                className="border-line bg-surface hover:border-accent focus-visible:outline-accent flex items-center justify-between gap-3 rounded-lg border p-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="min-w-0 font-medium break-words">{d.title}</span>
                <Chip status={d.status} className="shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
