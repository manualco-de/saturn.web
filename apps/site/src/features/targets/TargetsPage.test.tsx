import { screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { mockTargets } from "../../mocks/handlers/targets";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { TargetsPage } from "./TargetsPage";

describe("TargetsPage", () => {
  it("lists each target with its badge and a link to its page", async () => {
    renderWithProviders(<TargetsPage />);
    await screen.findByText("www.example.com");

    expect(screen.getAllByRole("row")).toHaveLength(3);
    mockTargets.forEach((target) => {
      const row = screen.getByRole("row", {
        name: new RegExp(target.hostname),
      });
      expect(
        within(row).getByRole("link", { name: target.hostname }),
      ).toHaveAttribute("href", `/targets/${target.id}`);
    });
    const [verified, unverified] = mockTargets.map((target) =>
      screen.getByRole("row", { name: new RegExp(target.hostname) }),
    );
    expect(within(verified as HTMLElement).getByText("Verified")).toBeVisible();
    expect(
      within(unverified as HTMLElement).getByText("Not verified"),
    ).toBeVisible();
  });

  it("links to the add target page from the header", async () => {
    renderWithProviders(<TargetsPage />);
    await screen.findByText("www.example.com");
    expect(screen.getByRole("link", { name: "Add target" })).toHaveAttribute(
      "href",
      "/targets/new",
    );
  });

  it("shows an empty state with the add link when there are no targets", async () => {
    server.use(http.get("/api/targets", () => HttpResponse.json([])));
    renderWithProviders(<TargetsPage />);
    expect(await screen.findByText(/no targets yet/)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Add target" })).toHaveLength(2);
  });

  it("shows an error alert when loading fails", async () => {
    server.use(
      http.get("/api/targets", () =>
        HttpResponse.json(
          { error: { code: "server_error", message: "Boom.", fields: null } },
          { status: 500 },
        ),
      ),
    );
    renderWithProviders(<TargetsPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Could not load your targets.",
    );
  });
});
