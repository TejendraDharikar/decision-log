import { PageTransition } from "@/components/PageTransition";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { proposeDecisionAction } from "../actions";

const fieldStyles =
  "border-field bg-surface placeholder:text-muted focus-visible:outline-accent w-full rounded-lg border p-3 focus-visible:outline-3 focus-visible:-outline-offset-1";

export default async function NewDecisionPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <PageTransition>
      <div>
        <h1 className="font-display mb-2 text-5xl font-bold sm:text-6xl">Propose a decision</h1>
        <p className="text-desk-muted mb-8">Capture a decision and the reasoning behind it.</p>
        {error && <Alert>{error}</Alert>}
        <form action={proposeDecisionAction} className="sheet tilt text-ink">
          <div className="bg-surface relative space-y-5 rounded-xl p-5 sm:p-8">
            <label className="block space-y-1.5 text-sm font-medium">
              <span>Title</span>
              <input name="title" required className={`${fieldStyles} text-base font-normal`} />
            </label>
            <label className="block space-y-1.5 text-sm font-medium">
              <span>Reason</span>
              <textarea
                name="reason"
                placeholder="Why is this decision being made?"
                rows={6}
                required
                className={`${fieldStyles} text-base font-normal`}
              />
            </label>
            <div className="pb-1">
              <Button>Propose decision</Button>
            </div>
          </div>
        </form>
      </div>
    </PageTransition>
  );
}
