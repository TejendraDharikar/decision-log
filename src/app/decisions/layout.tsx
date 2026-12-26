import { cookies } from "next/headers";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { switchUserAction } from "./actions";

const USERS = ["u1", "u2", "u3"];

export default async function DecisionLayout({ children }: { children: React.ReactNode }) {
  const current = (await cookies()).get("user-id")?.value ?? "";

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-1 flex-col px-5 py-8 sm:px-6">
      <header className="border-line mb-8 flex items-center justify-between border-b pb-4">
        <Link href="/decisions" className="text-accent font-semibold">
          Decision Log
        </Link>
        <form action={switchUserAction} className="flex items-center gap-2 text-sm">
          <span className="text-muted">{current ? `Acting as ${current}` : "Not logged in"}</span>
          <select
            name="userId"
            defaultValue={current}
            className="border-line bg-surface focus:border-accent focus:ring-accent/15 rounded-md border px-2 py-1 transition-colors duration-150 focus:ring-4 focus:outline-none"
          >
            {USERS.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
          <Button size="sm">Switch</Button>
        </form>
      </header>
      {children}
    </div>
  );
}
