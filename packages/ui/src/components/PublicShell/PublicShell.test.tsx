import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PublicShell } from "./PublicShell";

describe("PublicShell", () => {
  it("renders banner, main and contentinfo landmarks and the actions", () => {
    render(
      <PublicShell
        brand="Saturn"
        actions={<a href="/login">Log in</a>}
        footer={<p>Terms</p>}
      >
        Page content
      </PublicShell>,
    );

    const header = screen.getByRole("banner");
    expect(within(header).getByText("Saturn")).toBeInTheDocument();
    expect(
      within(header).getByRole("link", { name: "Log in" }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("main")).getByText("Page content"),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("contentinfo")).getByText("Terms"),
    ).toBeInTheDocument();
  });

  it("renders without a footer", () => {
    render(
      <PublicShell brand="Saturn" actions={null}>
        Page content
      </PublicShell>,
    );
    expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();
  });
});
