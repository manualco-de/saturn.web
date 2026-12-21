import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("renders the title as a level 2 heading by default", () => {
    render(<EmptyState title="No sites yet" />);
    expect(
      screen.getByRole("heading", { level: 2, name: "No sites yet" }),
    ).toBeInTheDocument();
  });

  it("renders the title as a level 1 heading when asked", () => {
    render(<EmptyState title="No sites yet" headingLevel={1} />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders actions, description and children", () => {
    render(
      <EmptyState
        title="No sites yet"
        description="Add your first site."
        actions={<button>Add site</button>}
      >
        <p>Extra</p>
      </EmptyState>,
    );
    expect(
      screen.getByRole("button", { name: "Add site" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Add your first site.")).toBeInTheDocument();
    expect(screen.getByText("Extra")).toBeInTheDocument();
  });
});
