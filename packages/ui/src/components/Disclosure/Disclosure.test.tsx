import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Disclosure } from "./Disclosure";

describe("Disclosure", () => {
  it("hides its content until opened", () => {
    const { container } = render(
      <Disclosure summary="Details">Hidden text</Disclosure>,
    );
    const details = container.querySelector("details") as HTMLDetailsElement;
    expect(screen.getByText("Hidden text")).not.toBeVisible();

    // jsdom does not toggle details on a summary click, so open it directly.
    details.open = true;
    expect(screen.getByText("Hidden text")).toBeVisible();
  });

  it("is open at once with defaultOpen", () => {
    const { container } = render(
      <Disclosure summary="Details" defaultOpen>
        Shown text
      </Disclosure>,
    );
    expect(container.querySelector("details")).toHaveAttribute("open");
    expect(screen.getByText("Shown text")).toBeVisible();
  });

  it("colours the left edge", () => {
    const { container } = render(
      <Disclosure summary="Details" edge="critical">
        Body
      </Disclosure>,
    );
    expect(container.querySelector("details")).toHaveClass(
      "border-l-severity-critical",
    );
  });
});
