import { fireEvent, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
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
  it("shows the record name and value with a copy button each", async () => {
    renderPage(unverifiedTarget.id);

    expect(await screen.findByText("shop.example.org")).toBeInTheDocument();
    expect(screen.getByText("Not verified")).toBeInTheDocument();
    expect(
      screen.getByText("_saturn-verify.shop.example.org"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("saturn-verify=b3RoZXJfdG9rZW5fZXhhbXBsZQ"),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Copy" })).toHaveLength(3);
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

    fireEvent.click(
      await screen.findByRole("button", { name: "Check verification" }),
    );

    expect(
      await screen.findByText("Ownership verified on 19/12/2026."),
    ).toBeInTheDocument();
    expect(verifyRequests).toBe(1);
  });

  it("shows the message when verification fails", async () => {
    server.use(
      http.post("/api/targets/:id/verify", () =>
        HttpResponse.json(
          {
            error: {
              code: "verification_failed",
              message:
                "No TXT record found at _saturn-verify.shop.example.org.",
              fields: null,
            },
          },
          { status: 422 },
        ),
      ),
    );
    renderPage(unverifiedTarget.id);

    fireEvent.click(
      await screen.findByRole("button", { name: "Check verification" }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No TXT record found at _saturn-verify.shop.example.org.",
    );
  });

  it("shows the verified date for a verified target", async () => {
    renderPage(verifiedTarget.id);

    expect(
      await screen.findByText("Ownership verified on 18/12/2026."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Check verification" }),
    ).not.toBeInTheDocument();
  });

  it("needs two clicks to delete, then returns to the list", async () => {
    let deleted: string | undefined;
    server.use(
      http.delete("/api/targets/:id", ({ params }) => {
        deleted = params.id as string;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    renderPage(unverifiedTarget.id);

    fireEvent.click(
      await screen.findByRole("button", { name: "Delete target" }),
    );
    expect(deleted).toBeUndefined();
    fireEvent.click(screen.getByRole("button", { name: "Confirm delete" }));

    expect(await screen.findByText("Targets list")).toBeInTheDocument();
    expect(deleted).toBe(unverifiedTarget.id);
  });

  it("shows the not-found alert with a link back", async () => {
    renderPage("missing");

    expect(await screen.findByText("Target not found")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to targets" }),
    ).toHaveAttribute("href", "/targets");
  });
});
