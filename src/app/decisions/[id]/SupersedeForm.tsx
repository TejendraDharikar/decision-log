import { Button } from "@/components/ui/Button";
import { supersedeDecisionAction } from "../actions";

type SupersedeFormProps = {
  decisionId: string;
  /** Other approved decisions, the only ones allowed as a replacement */
  replacements: { id: string; title: string }[];
};

export function SupersedeForm({ decisionId, replacements }: SupersedeFormProps) {
  if (replacements.length === 0) {
    return (
      <p className="text-muted text-sm">
        To supersede this decision, first approve the one that replaces it.
      </p>
    );
  }

  return (
    <form
      action={supersedeDecisionAction.bind(null, decisionId)}
      className="flex flex-wrap items-end gap-3"
    >
      <label className="min-w-[min(100%,14rem)] flex-1 space-y-1.5 text-sm font-medium">
        <span>Replace with</span>
        <select
          name="newDecisionId"
          required
          defaultValue=""
          className="border-field bg-surface focus-visible:outline-accent block h-10 w-full rounded-lg border px-3 text-base font-normal focus-visible:outline-3 focus-visible:-outline-offset-1"
        >
          <option value="" disabled>
            Choose an approved decision
          </option>
          {replacements.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
      </label>
      <Button>Supersede</Button>
    </form>
  );
}
