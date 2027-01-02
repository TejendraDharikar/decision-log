import type { ReactNode } from "react";

export function Alert({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="border-rejected-fg bg-rejected-bg text-rejected-fg mb-6 rounded-lg border-2 p-3 text-sm font-medium"
    >
      {children}
    </p>
  );
}
