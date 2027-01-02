import { cookies } from "next/headers";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { switchUserAction } from "./actions";

const USERS = ["u1", "u2", "u3"];

export default async function DecisionLayout({ children }: { children: React.ReactNode }) {
  const current = (await cookies()).get("user-id")?.value ?? "";

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-1 flex-col px-5 py-8 sm:px-6">
      <header
        style={{ viewTransitionName: "site-header" }}
        className="mb-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
      >
        <Link
          href="/decisions"
          transitionTypes={["nav-back"]}
          className="font-display focus-visible:outline-brass rounded text-2xl font-bold focus-visible:outline-3 focus-visible:outline-offset-4"
        >
          Decision Log
        </Link>
        <form action={switchUserAction} className="flex items-center gap-2 text-sm">
          <span className="text-desk-muted">
            {current ? `Acting as ${current}` : "Not logged in"}
          </span>
          <select
            name="userId"
            defaultValue={current}
            aria-label="Act as"
            className="border-desk-line bg-well text-desk focus-visible:outline-brass rounded-md border px-2 py-1 focus-visible:outline-3 focus-visible:outline-offset-2"
          >
            {USERS.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
          <Button size="sm" variant="brass">
            Switch
          </Button>
        </form>
      </header>
      {children}
    </div>
  );
}
