// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import DecisionsPage from "./page";

const { execute } = vi.hoisted(() => ({ execute: vi.fn() }));
vi.mock("@/composition-root", () => ({ useCases: { listDecisions: { execute } } }));

describe("DecisionsPage", () => {
  beforeEach(() => execute.mockReset());

  it("links each decision to its page and shows its status", async () => {
    execute.mockResolvedValue([
      { id: "d1", title: "Use SQLite", status: "approved" },
      { id: "d2", title: "Drop Redis", status: "proposed" },
    ]);
    render(await DecisionsPage());

    const first = screen.getByRole("link", { name: /Use SQLite/ });
    expect(first).toHaveAttribute("href", "/decisions/d1");
    expect(first).toHaveTextContent("approved");
    expect(screen.getByRole("link", { name: /Drop Redis/ })).toHaveAttribute(
      "href",
      "/decisions/d2",
    );
  });

  it("shows an empty state with a way to propose a decision", async () => {
    execute.mockResolvedValue([]);
    render(await DecisionsPage());

    expect(screen.getByText("No decisions yet.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Propose decision" })).toHaveAttribute(
      "href",
      "/decisions/new",
    );
  });
});
