// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";
import { Chip } from "./Chip";

describe("Button", () => {
  it("defaults to the primary variant and forwards button props", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Approve</Button>);

    const button = screen.getByRole("button", { name: "Approve" });
    await userEvent.click(button);

    expect(button).toHaveClass("bg-accent");
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("applies the danger variant", () => {
    render(<Button variant="danger">Reject</Button>);
    const button = screen.getByRole("button", { name: "Reject" });
    expect(button).toHaveClass("text-rejected-fg");
    expect(button).not.toHaveClass("bg-accent");
  });

  it("lets className override variant classes", () => {
    render(<Button className="px-8">Wide</Button>);
    const button = screen.getByRole("button", { name: "Wide" });
    expect(button).toHaveClass("px-8");
    expect(button).not.toHaveClass("px-4");
  });
});

describe("Chip", () => {
  it.each(["proposed", "approved", "rejected", "superseded"] as const)("styles %s", (status) => {
    render(<Chip status={status} />);
    expect(screen.getByText(status)).toHaveClass(`bg-${status}-bg`, `text-${status}-fg`);
  });
});
