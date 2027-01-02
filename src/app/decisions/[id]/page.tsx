// src/app/decisions/[id]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCases } from "@/composition-root";
import { NotFoundError } from "@/application/errors";
import { DecisionCardTransition, PageTransition } from "@/components/PageTransition";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Stamp } from "@/components/ui/Stamp";
import { Tilt } from "@/components/ui/Tilt";
import { approveDecisionAction, rejectDecisionAction } from "../actions";
import { SupersedeForm } from "./SupersedeForm";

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

  const replacements =
    decision.status === "approved"
      ? (await useCases.listDecisions.execute({ status: "approved" })).filter(
          (d) => d.id !== decision.id,
        )
      : [];

  return (
    <PageTransition>
      <div>
        <Link
          href="/decisions"
          transitionTypes={["nav-back"]}
          className="text-desk-muted hover:text-desk focus-visible:outline-brass mb-5 inline-block rounded text-sm font-medium underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-4"
        >
          All decisions
        </Link>

        {error && <Alert>{error}</Alert>}

        <Tilt max={4}>
          <DecisionCardTransition id={decision.id}>
            <section className="sheet text-ink" data-stamped={decision.status !== "proposed"}>
              <div className="bg-surface relative rounded-xl p-5 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
                  <h1 className="font-display min-w-[min(100%,16rem)] flex-1 text-4xl leading-none font-bold break-words sm:text-5xl">
                    {decision.title}
                  </h1>
                  <Stamp status={decision.status} />
                </div>
                <p className="text-muted mt-5 text-sm">Proposed by {decision.authorId}</p>
                <p className="mt-6 max-w-prose leading-7 break-words whitespace-pre-wrap">
                  {decision.reason}
                </p>

                {decision.supersededBy && (
                  <p className="border-line text-muted mt-6 border-t pt-4 text-sm">
                    Replaced by{" "}
                    <Link
                      href={`/decisions/${decision.supersededBy}`}
                      transitionTypes={["nav-forward"]}
                      className="text-accent font-medium underline"
                    >
                      another decision
                    </Link>
                  </p>
                )}

                {decision.status === "proposed" && (
                  <div className="border-line mt-8 flex gap-3 border-t pt-6 pb-1">
                    <form action={approveDecisionAction.bind(null, decision.id)}>
                      <Button>Approve</Button>
                    </form>
                    <form action={rejectDecisionAction.bind(null, decision.id)}>
                      <Button variant="danger">Reject</Button>
                    </form>
                  </div>
                )}

                {decision.status === "approved" && (
                  <div className="border-line mt-8 border-t pt-6 pb-1">
                    <SupersedeForm decisionId={decision.id} replacements={replacements} />
                  </div>
                )}
              </div>
            </section>
          </DecisionCardTransition>
        </Tilt>

        <section className="mt-14">
          <h2 className="font-display mb-3 text-2xl font-semibold">Linked incidents</h2>
          {decision.incidents.length === 0 ? (
            <p className="text-desk-muted text-sm">None.</p>
          ) : (
            <ul className="space-y-2">
              {decision.incidents.map((i) => (
                <li key={i.id} className="bg-surface text-ink rounded-lg p-3 text-sm">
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
    </PageTransition>
  );
}
