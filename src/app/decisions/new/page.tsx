import { Button } from "@/components/ui/Button";
import { proposeDecisionAction } from "../actions";

export default async function NewDecisionPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <div>
      <h1 className="font-display mb-1 text-3xl font-semibold">Propose a decision</h1>
      <p className="text-muted mb-6 text-sm">Capture a decision and the reasoning behind it.</p>
      {error && (
        <p className="border-rejected-fg/20 bg-rejected-bg text-rejected-fg mb-4 rounded-lg border p-3 text-sm">
          {error}
        </p>
      )}
      <form
        action={proposeDecisionAction}
        className="border-line bg-surface space-y-4 rounded-xl border p-5 shadow-sm sm:p-6"
      >
        <input
          name="title"
          placeholder="Title"
          aria-label="Title"
          required
          className="border-line bg-surface placeholder:text-muted focus:border-accent focus:ring-accent/15 w-full rounded-lg border p-3 transition-colors duration-150 focus:ring-4 focus:outline-none"
        />
        <textarea
          name="reason"
          placeholder="Why is this decision being made?"
          aria-label="Reason"
          rows={5}
          required
          className="border-line bg-surface placeholder:text-muted focus:border-accent focus:ring-accent/15 w-full rounded-lg border p-3 transition-colors duration-150 focus:ring-4 focus:outline-none"
        />
        <Button>Propose decision</Button>
      </form>
    </div>
  );
}
