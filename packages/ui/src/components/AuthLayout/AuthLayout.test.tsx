import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthLayout } from "./AuthLayout";

function renderLayout() {
  return render(
    <AuthLayout
      brand="Saturn"
      tagline="See what your site shows the internet."
      facts={["First fact", "Second fact"]}
      footer={<a href="/terms">Terms</a>}
    >
      <form aria-label="Log in" />
    </AuthLayout>,
  );
}

describe("AuthLayout", () => {
  it("renders one main landmark containing the children", () => {
    renderLayout();
    const main = screen.getByRole("main");
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(within(main).getByRole("form")).toBeInTheDocument();
  });

  it("renders the tagline and each fact", () => {
    renderLayout();
    expect(
      screen.getByText("See what your site shows the internet."),
    ).toBeInTheDocument();
    expect(screen.getByText("First fact")).toBeInTheDocument();
    expect(screen.getByText("Second fact")).toBeInTheDocument();
  });

  it("renders the facts as a list with one item per fact", () => {
    renderLayout();
    const list = screen.getByRole("list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
  });
});
