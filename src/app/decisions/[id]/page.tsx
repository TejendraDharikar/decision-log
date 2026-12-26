// src/app/decisions/[id]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCases } from "@/composition-root";
import { NotFoundError } from "@/application/errors";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { approveDecisionAction, rejectDecisionAction } from "../actions";

export default async function DecisionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const decision = await useCases.getDecision.execute({ decisionId: id }).catch((e) => {
    if (e instanceof NotFoundError) notFound();
    throw e;
  });

  return (
    <div className="space-y-6">
      {error && (
        <p className="border-rejected-fg/20 bg-rejected-bg text-rejected-fg rounded-lg border p-3 text-sm">
          {error}
        </p>
      )}

      <section className="border-line bg-surface rounded-xl border p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-semibold">{decision.title}</h1>
          <Chip status={decision.status} />
        </div>
        <p className="text-muted mt-2 text-sm">Proposed by {decision.authorId}</p>
        <p className="mt-5 leading-7 whitespace-pre-wrap">{decision.reason}</p>

        {decision.supersededBy && (
          <p className="border-line text-muted mt-4 border-t pt-4 text-sm">
            Replaced by{" "}
            <Link
              href={`/decisions/${decision.supersededBy}`}
              className="text-accent font-medium underline"
            >
              another decision
            </Link>
          </p>
        )}

        {decision.status === "proposed" && (
          <div className="border-line mt-6 flex gap-2 border-t pt-5">
            <form action={approveDecisionAction.bind(null, decision.id)}>
              <Button>Approve</Button>
            </form>
            <form action={rejectDecisionAction.bind(null, decision.id)}>
              <Button variant="danger">Reject</Button>
            </form>
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display mb-3 text-xl font-semibold">Linked incidents</h2>
        {decision.incidents.length === 0 ? (
          <p className="text-muted text-sm">None.</p>
        ) : (
          <ul className="space-y-2">
            {decision.incidents.map((i) => (
              <li key={i.id} className="border-line bg-surface rounded-lg border p-3 text-sm">
                <span className="font-medium">{i.title}</span>
                <span className="text-muted">
                  {" "}
                  · {i.severity} · {i.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
