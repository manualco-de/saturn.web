import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CodeBlock } from "./CodeBlock";

describe("CodeBlock", () => {
  it("shows the value in a monospace block", () => {
    render(<CodeBlock value="npm run build" />);
    const code = screen.getByText("npm run build");
    expect(code.closest("pre")).toHaveClass("font-mono");
  });

  it("includes a copy button, with a custom label when given", () => {
    render(<CodeBlock value="x" copyLabel="Copy prompt" />);
    expect(screen.getByRole("button")).toHaveTextContent("Copy prompt");
  });

  it("shows the label when given", () => {
    render(<CodeBlock value="x" label="TXT record" />);
    expect(screen.getByText("TXT record")).toBeInTheDocument();
  });

  it("wraps long lines only when wrap is set", () => {
    const { rerender } = render(<CodeBlock value="x" />);
    expect(screen.getByText("x").closest("pre")).toHaveClass("overflow-x-auto");
    rerender(<CodeBlock value="x" wrap />);
    expect(screen.getByText("x").closest("pre")).toHaveClass(
      "whitespace-pre-wrap",
    );
  });

  it("collapses to the given lines and expands on click", () => {
    render(<CodeBlock value={"one\ntwo\nthree"} collapsedLines={1} />);
    expect(screen.queryByText(/two/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show all" }));
    expect(screen.getByText(/two/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show less" }));
    expect(screen.queryByText(/two/)).not.toBeInTheDocument();
  });

  it("has no toggle when the value fits", () => {
    render(<CodeBlock value="one" collapsedLines={3} />);
    expect(
      screen.queryByRole("button", { name: "Show all" }),
    ).not.toBeInTheDocument();
  });
});
