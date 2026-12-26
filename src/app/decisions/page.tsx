import Link from "next/link";
import { useCases } from "@/composition-root";
import { buttonVariants } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

export default async function DecisionsPage() {
  const decisions = await useCases.listDecisions.execute();

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold">Decisions</h1>
        <Link href="/decisions/new" className={buttonVariants()}>
          Propose decision
        </Link>
      </div>
      {decisions.length === 0 ? (
        <p className="text-muted text-sm">No decisions yet.</p>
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
