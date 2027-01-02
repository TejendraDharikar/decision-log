import type { CSSProperties } from "react";
import Link from "next/link";
import { useCases } from "@/composition-root";
import {
  DecisionCardTransition,
  DrawerFrontTransition,
  PageTransition,
} from "@/components/PageTransition";
import { buttonVariants } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Tilt } from "@/components/ui/Tilt";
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
    <PageTransition>
      <div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-5xl font-bold sm:text-6xl">Decisions</h1>
          <Link
            href="/decisions/new"
            transitionTypes={["nav-forward"]}
            className={buttonVariants({ variant: "brass" })}
          >
            Propose decision
          </Link>
        </div>
        <nav aria-label="Filter by status" className="flex gap-0.5 px-1 sm:gap-1.5 sm:px-4">
          {[undefined, ...DECISION_STATUSES].map((option) => (
            <Link
              key={option ?? "all"}
              href={option ? `/decisions?status=${option}` : "/decisions"}
              transitionTypes={["filter"]}
              aria-current={option === status ? "page" : undefined}
              className={cn(
                "font-display bg-desk-line text-desk focus-visible:outline-brass mt-2 rounded-t-lg px-2 py-1.5 text-[0.9375rem] font-semibold capitalize transition-[margin,padding,background-color] duration-200 hover:mt-1 hover:pb-2.5 focus-visible:outline-3 focus-visible:-outline-offset-3 sm:px-4 sm:text-lg",
                option === status && "bg-brass text-brass-ink mt-0 pb-3.5 hover:mt-0 hover:pb-3.5",
              )}
            >
              {option ?? "all"}
            </Link>
          ))}
        </nav>
        <Tilt className="bg-well rounded-t-xl px-3 pt-8 shadow-[inset_0_14px_24px_-10px_rgb(0_0_0/0.6)] sm:px-6">
          {decisions.length === 0 ? (
            <p className="text-desk-muted px-2 pt-6 pb-20 text-center">
              {status ? `No ${status} decisions.` : "No decisions yet."}
            </p>
          ) : (
            <ul>
              {decisions.map((d, i) => (
                <DecisionCardTransition key={d.id} id={d.id}>
                  <li
                    className="file-card not-first:-mt-[4.5rem]"
                    style={{ "--i": i } as CSSProperties}
                  >
                    <Link
                      href={`/decisions/${d.id}`}
                      transitionTypes={["nav-forward"]}
                      className="bg-surface text-ink focus-visible:outline-brass block rounded-lg focus-visible:outline-3"
                    >
                      <span className="flex min-h-15 items-start justify-between gap-3 border-b border-[#e3a3a0] px-4 pt-4 pb-3 sm:px-5">
                        <span className="font-display min-w-0 text-xl leading-6 font-semibold break-words">
                          {d.title}
                        </span>
                        <Chip status={d.status} className="shrink-0" />
                      </span>
                      <span className="ruled block h-20" />
                    </Link>
                  </li>
                </DecisionCardTransition>
              ))}
            </ul>
          )}
          <DrawerFrontTransition>
            <div className="drawer-front bg-accent relative -mt-14 flex justify-center rounded-lg px-4 py-6">
              <p className="border-brass text-ink rounded border-4 bg-[#fffdf5] px-5 py-1 text-sm font-medium">
                {decisions.length} {status} {decisions.length === 1 ? "decision" : "decisions"}
              </p>
            </div>
          </DrawerFrontTransition>
        </Tilt>
      </div>
    </PageTransition>
  );
}
