import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppShell } from "./AppShell";

describe("AppShell", () => {
  it("renders banner, navigation and main landmarks with the given content", () => {
    render(
      <AppShell
        brand="Saturn"
        nav={<a href="/targets">Targets</a>}
        userSlot="jane@example.com"
        banner={<p>Verify your email</p>}
      >
        Page content
      </AppShell>,
    );

    const header = screen.getByRole("banner");
    expect(within(header).getByText("Saturn")).toBeInTheDocument();
    expect(within(header).getByText("jane@example.com")).toBeInTheDocument();
    expect(
      within(screen.getByRole("navigation")).getByRole("link", {
        name: "Targets",
      }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("main")).getByText("Page content"),
    ).toBeInTheDocument();
    expect(screen.getByText("Verify your email")).toBeInTheDocument();
  });

  it("renders without a banner", () => {
    render(
      <AppShell brand="Saturn" nav={null} userSlot={null}>
        Page content
      </AppShell>,
    );
    expect(screen.queryByText("Verify your email")).not.toBeInTheDocument();
  });

  it("renders without nav, and puts the footer in a contentinfo landmark", () => {
    render(
      <AppShell brand="Saturn" userSlot={null} footer={<p>Terms</p>}>
        Page content
      </AppShell>,
    );
    expect(
      within(screen.getByRole("contentinfo")).getByText("Terms"),
    ).toBeInTheDocument();
  });
});
