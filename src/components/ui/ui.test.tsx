// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";
import { Chip } from "./Chip";
import { Stamp } from "./Stamp";
import { Tilt } from "./Tilt";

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

describe("Stamp", () => {
  it("slams reviewed decisions onto the card, but not proposed ones", () => {
    const { rerender } = render(<Stamp status="proposed" />);
    expect(screen.getByText("proposed")).toHaveAttribute("data-slam", "false");

    rerender(<Stamp status="approved" />);
    expect(screen.getByText("approved")).toHaveAttribute("data-slam", "true");
  });
});

describe("Tilt", () => {
  const setup = () => {
    render(<Tilt max={5} data-testid="tilt" />);
    const element = screen.getByTestId("tilt");
    element.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);
    return element;
  };

  it("follows the mouse and returns to rest", () => {
    const element = setup();
    fireEvent(element, pointer("pointermove", "mouse", 200, 0));
    expect(element.style.getPropertyValue("--tilt-x")).toBe("5.00deg");
    expect(element.style.getPropertyValue("--tilt-y")).toBe("5.00deg");

    fireEvent.pointerLeave(element);
    expect(element.style.getPropertyValue("--tilt-x")).toBe("");
  });

  it("ignores touch", () => {
    const element = setup();
    fireEvent(element, pointer("pointermove", "touch", 200, 0));
    expect(element.style.getPropertyValue("--tilt-x")).toBe("");
  });
});

// jsdom does not carry pointerType through fireEvent
function pointer(type: string, pointerType: string, clientX: number, clientY: number) {
  const event = new MouseEvent(type, { bubbles: true, clientX, clientY });
  return Object.defineProperty(event, "pointerType", { value: pointerType });
}
