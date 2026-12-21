import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Breadcrumbs } from "./Breadcrumbs";

describe("Breadcrumbs", () => {
  it("renders a navigation landmark and marks the last item as current", () => {
    render(
      <Breadcrumbs items={[<a href="/targets">Targets</a>, "example.com"]} />,
    );
    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" }),
    ).toBeInTheDocument();
    const current = screen.getByText("example.com").closest("li");
    expect(current).toHaveAttribute("aria-current", "page");
    expect(
      screen.getByRole("link", { name: "Targets" }).closest("li"),
    ).not.toHaveAttribute("aria-current");
  });
});
