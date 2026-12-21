import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card } from "./Card";

describe("Card", () => {
  it("renders the title as a heading", () => {
    render(<Card title="Scan summary">Body</Card>);
    expect(
      screen.getByRole("heading", { name: "Scan summary" }),
    ).toBeInTheDocument();
  });

  it("renders actions and footer when given", () => {
    render(
      <Card title="Targets" actions={<button>Add</button>} footer="Updated">
        Body
      </Card>,
    );
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
    expect(screen.getByText("Updated")).toBeInTheDocument();
  });

  it("renders only its children without title, actions or footer", () => {
    render(<Card>Body</Card>);
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("renders children of a flush card", () => {
    render(<Card flush>Table</Card>);
    expect(screen.getByText("Table")).toBeInTheDocument();
  });

  it("keeps the heading level with title and actions", () => {
    render(
      <Card title="Sites" actions={<button>Add</button>} headingLevel={3}>
        Body
      </Card>,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Sites" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
  });

  it("renders an h2 by default and an h3 when asked", () => {
    const { rerender } = render(<Card title="Summary">Body</Card>);
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    rerender(
      <Card title="Summary" headingLevel={3}>
        Body
      </Card>,
    );
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });
});
