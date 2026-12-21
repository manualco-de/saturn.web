import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Steps } from "./Steps";

const items = [
  { title: "Add a site" },
  { title: "Verify ownership", content: "Add the DNS record." },
  { title: "Run a scan" },
];

describe("Steps", () => {
  it("renders one list item per step", () => {
    render(<Steps items={items} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("marks the current step", () => {
    render(<Steps items={items} current={1} />);
    const marked = screen
      .getAllByRole("listitem")
      .filter((item) => item.getAttribute("aria-current") === "step");
    expect(marked).toHaveLength(1);
    expect(marked[0]).toHaveTextContent("Verify ownership");
  });

  it("marks no step without current", () => {
    render(<Steps items={items} />);
    screen
      .getAllByRole("listitem")
      .forEach((item) => expect(item).not.toHaveAttribute("aria-current"));
  });

  it("renders step content", () => {
    render(<Steps items={items} />);
    expect(screen.getByText("Add the DNS record.")).toBeInTheDocument();
  });
});
