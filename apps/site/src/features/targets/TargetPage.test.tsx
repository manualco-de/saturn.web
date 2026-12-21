import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { failing } from "../../mocks/overrides";
import { mockTargets } from "../../mocks/handlers/targets";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { TargetPage } from "./TargetPage";

const byHostname = (hostname: string) => {
  const target = mockTargets.find(
    (candidate) => candidate.hostname === hostname,
  );
  if (!target) throw new Error(`No mock target ${hostname}`);
  return target;
};
const verifiedTarget = byHostname("www.example.com");
const unverifiedTarget = byHostname("shop.example.org");

const renderPage = (id: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/targets/:id" element={<TargetPage />} />
      <Route path="/targets" element={<p>Targets list</p>} />
    </Routes>,
    { route: `/targets/${id}` },
  );

describe("TargetPage", () => {
  it("shows the record type, name and value, each with a copy button", async () => {
    renderPage(unverifiedTarget.id);

    expect(
      await screen.findByRole("heading", { name: "shop.example.org" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Not verified")).toBeInTheDocument();
    expect(screen.getByText("TXT")).toBeInTheDocument();
    expect(
      screen.getByText("_saturn-verify.shop.example.org"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("saturn-verify=b3RoZXJfdG9rZW5fZXhhbXBsZQ"),
    ).toBeInTheDocument();
    for (const term of ["Type", "Name", "Value"]) {
      expect(
        screen.getByRole("button", { name: `Copy ${term}` }),
      ).toBeInTheDocument();
    }
  });

  it("shows the verified state after a successful check", async () => {
    let verifyRequests = 0;
    server.use(
      http.post("/api/targets/:id/verify", ({ params }) => {
        verifyRequests += 1;
        expect(params.id).toBe(unverifiedTarget.id);
        return HttpResponse.json({
          ...unverifiedTarget,
          verified: true,
          verified_at: "2026-12-19T00:00:00Z",
        });
      }),
    );
    renderPage(unverifiedTarget.id);

    fireEvent.click(await screen.findByRole("button", { name: "Check now" }));

    expect(
      await screen.findByText("Ownership verified on 19/12/2026."),
    ).toBeInTheDocument();
    expect(verifyRequests).toBe(1);
  });

  it("warns that the record is not found yet and keeps the record visible", async () => {
    server.use(
      failing(
        "post",
        "/api/targets/:id/verify",
        422,
        "verification_failed",
        "No TXT record found.",
      ),
    );
    renderPage(unverifiedTarget.id);

    fireEvent.click(await screen.findByRole("button", { name: "Check now" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "We could not find the record yet.",
    );
    expect(
      screen.getByText("saturn-verify=b3RoZXJfdG9rZW5fZXhhbXBsZQ"),
    ).toBeInTheDocument();
  });

  it("shows the verified date for a verified site", async () => {
    renderPage(verifiedTarget.id);

    expect(
      await screen.findByText("Ownership verified on 18/12/2026."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Check now" }),
    ).not.toBeInTheDocument();
  });

  it("closes the delete dialog on Cancel without a request", async () => {
    let deleteRequests = 0;
    server.use(
      http.delete("/api/targets/:id", () => {
        deleteRequests += 1;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    renderPage(unverifiedTarget.id);

    fireEvent.click(await screen.findByRole("button", { name: "Delete site" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveTextContent("Delete shop.example.org?");
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));

    await waitFor(() => expect(dialog).not.toHaveAttribute("open"));
    expect(deleteRequests).toBe(0);
  });

  it("deletes from the dialog and returns to the list", async () => {
    let deleted: string | undefined;
    server.use(
      http.delete("/api/targets/:id", ({ params }) => {
        deleted = params.id as string;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    renderPage(unverifiedTarget.id);

    fireEvent.click(await screen.findByRole("button", { name: "Delete site" }));
    fireEvent.click(
      within(await screen.findByRole("dialog")).getByRole("button", {
        name: "Delete site",
      }),
    );

    expect(await screen.findByText("Targets list")).toBeInTheDocument();
    expect(deleted).toBe(unverifiedTarget.id);
  });

  it("shows the not-found content", async () => {
    renderPage("missing");

    expect(
      await screen.findByText("We could not find that page"),
    ).toBeInTheDocument();
  });

  it("offers to try again when the site cannot be loaded", async () => {
    server.use(
      failing(
        "get",
        "/api/targets/:id",
        500,
        "internal_error",
        "Server error.",
      ),
    );
    renderPage(unverifiedTarget.id);

    expect(
      await screen.findByText("Could not load this site."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Try again" }),
    ).toBeInTheDocument();
  });
});
