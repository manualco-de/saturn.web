import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AppShell } from "./AppShell";
import { navItemClasses } from "./navItemClasses";

function renderShell() {
  return render(
    <AppShell
      brand="Saturn"
      nav={<a href="/targets">Targets</a>}
      userSlot="jane@example.com"
      banner={<p>Verify your email</p>}
      footer={<p>Terms</p>}
    >
      Page content
    </AppShell>,
  );
}

describe("AppShell", () => {
  it("renders banner, navigation, main and contentinfo landmarks with the given content", () => {
    renderShell();

    expect(
      within(screen.getByRole("banner")).getByText("Saturn"),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("navigation")).getByRole("link", {
        name: "Targets",
      }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("main")).getByText("Page content"),
    ).toBeInTheDocument();
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("jane@example.com")).toBeInTheDocument();
    expect(within(footer).getByText("Terms")).toBeInTheDocument();
    expect(screen.getByText("Verify your email")).toBeInTheDocument();
  });

  it("renders without a banner or footer", () => {
    render(
      <AppShell brand="Saturn" nav={null} userSlot={null}>
        Page content
      </AppShell>,
    );
    expect(screen.queryByText("Verify your email")).not.toBeInTheDocument();
  });

  it("opens the menu, and Escape closes it", async () => {
    const user = userEvent.setup();
    renderShell();
    const button = screen.getByRole("button", { name: "Open menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the menu when a link in the nav is clicked", async () => {
    const user = userEvent.setup();
    renderShell();
    const button = screen.getByRole("button", { name: "Open menu" });

    await user.click(button);
    await user.click(screen.getByRole("link", { name: "Targets" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the menu with the Close menu button", async () => {
    const user = userEvent.setup();
    renderShell();
    const button = screen.getByRole("button", { name: "Open menu" });

    await user.click(button);
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});

describe("navItemClasses", () => {
  it("styles the current item differently", () => {
    expect(navItemClasses({ current: true })).not.toBe(
      navItemClasses({ current: false }),
    );
  });
});
