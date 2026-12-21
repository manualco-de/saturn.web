import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageHeader } from "./PageHeader";

describe("PageHeader", () => {
  it("renders the title as a level-1 heading and its actions", () => {
    render(
      <PageHeader
        title="Targets"
        description="Your sites"
        actions={<button>Add target</button>}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Targets" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Your sites")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Add target" }),
    ).toBeInTheDocument();
  });

  it("renders breadcrumbs and a mono title", () => {
    render(
      <PageHeader title="example.com" mono breadcrumbs={<nav>Sites</nav>} />,
    );
    expect(screen.getByText("Sites")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("font-mono");
  });
});
