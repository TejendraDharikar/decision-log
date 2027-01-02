// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import DecisionsPage from "./page";

const { execute } = vi.hoisted(() => ({ execute: vi.fn() }));
vi.mock("@/composition-root", () => ({ useCases: { listDecisions: { execute } } }));

const renderPage = async (params: { status?: string | string[] } = {}) =>
  render(await DecisionsPage({ searchParams: Promise.resolve(params) }));

describe("DecisionsPage", () => {
  beforeEach(() => execute.mockReset());

  it("links each decision to its page and shows its status", async () => {
    execute.mockResolvedValue([
      { id: "d1", title: "Use SQLite", status: "approved" },
      { id: "d2", title: "Drop Redis", status: "proposed" },
    ]);
    await renderPage();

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
    await renderPage();

    expect(execute).toHaveBeenCalledWith({ status: undefined });
    expect(screen.getByText("No decisions yet.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Propose decision" })).toHaveAttribute(
      "href",
      "/decisions/new",
    );
  });

  it("filters by status and marks the active filter", async () => {
    execute.mockResolvedValue([]);
    await renderPage({ status: "rejected" });

    expect(execute).toHaveBeenCalledWith({ status: "rejected" });
    expect(screen.getByText("No rejected decisions.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "rejected" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "all" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "approved" })).toHaveAttribute(
      "href",
      "/decisions?status=approved",
    );
  });

  it.each([["nonsense"], [["approved", "rejected"]]])(
    "ignores the invalid status %j",
    async (status) => {
      execute.mockResolvedValue([]);
      await renderPage({ status });

      expect(execute).toHaveBeenCalledWith({ status: undefined });
      expect(screen.getByRole("link", { name: "all" })).toHaveAttribute("aria-current", "page");
    },
  );
});
