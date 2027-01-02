// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SupersedeForm } from "./SupersedeForm";

vi.mock("../actions", () => ({ supersedeDecisionAction: vi.fn() }));

describe("SupersedeForm", () => {
  it("makes the user choose one of the replacements", () => {
    render(<SupersedeForm decisionId="d1" replacements={[{ id: "d2", title: "Use SQLite" }]} />);

    const select = screen.getByRole("combobox", { name: "Replace with" });
    expect(select).toBeRequired();
    expect(select).toHaveValue("");
    expect(screen.getByRole("option", { name: "Use SQLite" })).toHaveValue("d2");
    expect(screen.getByRole("button", { name: "Supersede" })).toBeInTheDocument();
  });

  it("explains what to do when nothing can replace the decision", () => {
    render(<SupersedeForm decisionId="d1" replacements={[]} />);

    expect(screen.getByText(/first approve the one that replaces it/)).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
