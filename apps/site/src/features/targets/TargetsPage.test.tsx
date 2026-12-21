import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { getMockTarget, mockTargets } from "../../mocks/handlers/targets";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { TargetsPage } from "./TargetsPage";

const scanned = getMockTarget("www.example.com");
const unscanned = getMockTarget("shop.example.org");

const row = (hostname: string) =>
  screen.getByRole("row", { name: new RegExp(hostname) });

describe("TargetsPage", () => {
  it("lists each site with its ownership badge and a link to its page", async () => {
    renderWithProviders(<TargetsPage />);
    await screen.findByText("www.example.com");

    expect(screen.getAllByRole("row")).toHaveLength(3);
    mockTargets.forEach((target) => {
      expect(
        within(row(target.hostname)).getByRole("link", {
          name: target.hostname,
        }),
      ).toHaveAttribute("href", `/targets/${target.id}`);
    });
    expect(within(row("www.example.com")).getByText("Verified")).toBeVisible();
    expect(
      within(row("shop.example.org")).getByText("Not verified"),
    ).toBeVisible();
  });

  it("shows the grade and score of a completed latest scan", async () => {
    renderWithProviders(<TargetsPage />);
    await screen.findByText("www.example.com");
    expect(
      within(row("www.example.com")).getByRole("img", { name: /42/ }),
    ).toBeVisible();
    expect(
      within(row("www.example.com")).getAllByText("18/12/2026"),
    ).toHaveLength(2);
  });

  it("shows Not scanned yet when latest_scan is null or missing", async () => {
    const withoutScan = Object.fromEntries(
      Object.entries(unscanned).filter(([key]) => key !== "latest_scan"),
    );
    server.use(
      http.get("/api/targets", () =>
        HttpResponse.json([withoutScan, { ...unscanned, id: "other" }]),
      ),
    );
    renderWithProviders(<TargetsPage />);
    await screen.findAllByText("shop.example.org");
    expect(screen.getAllByText("Not scanned yet")).toHaveLength(2);
  });

  it("shows the Running badge for a running latest scan", async () => {
    server.use(
      http.get("/api/targets", () =>
        HttpResponse.json([
          {
            ...scanned,
            latest_scan: {
              ...scanned.latest_scan,
              status: "running",
              score: null,
              grade: null,
              finished_at: null,
            },
          },
        ]),
      ),
    );
    renderWithProviders(<TargetsPage />);
    expect(await screen.findByText("Running")).toBeVisible();
  });

  it("links to the add site page from the header", async () => {
    renderWithProviders(<TargetsPage />);
    await screen.findByText("www.example.com");
    expect(screen.getByRole("link", { name: "Add site" })).toHaveAttribute(
      "href",
      "/targets/new",
    );
  });

  it("shows the first-run empty state when there are no sites", async () => {
    server.use(http.get("/api/targets", () => HttpResponse.json([])));
    renderWithProviders(<TargetsPage />);
    expect(await screen.findByText("Add your first site")).toBeVisible();
    expect(screen.getByText("Add your site")).toBeVisible();
    expect(
      screen.getByText("Prove you own it with a DNS record"),
    ).toBeVisible();
    expect(screen.getByText("Scan and get fix prompts")).toBeVisible();
    screen
      .getAllByRole("link", { name: "Add site" })
      .forEach((link) => expect(link).toHaveAttribute("href", "/targets/new"));
  });

  it("shows neither the table nor the empty state while loading", () => {
    renderWithProviders(<TargetsPage />);
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.queryByText("Add your first site")).not.toBeInTheDocument();
  });

  it("shows an error with Try again, which loads the sites again", async () => {
    let failNext = true;
    server.use(
      http.get("/api/targets", () =>
        failNext
          ? HttpResponse.json(
              {
                error: { code: "server_error", message: "Boom.", fields: null },
              },
              { status: 500 },
            )
          : HttpResponse.json(mockTargets),
      ),
    );
    renderWithProviders(<TargetsPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Could not load your sites.",
    );
    failNext = false;
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("www.example.com")).toBeVisible();
  });
});
