import { fireEvent, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { AddTargetPage } from "./AddTargetPage";

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route path="/targets/new" element={<AddTargetPage />} />
      <Route path="/targets/:id" element={<p>Target page</p>} />
    </Routes>,
    { route: "/targets/new" },
  );

const submit = (hostname: string) => {
  fireEvent.change(screen.getByLabelText("Hostname"), {
    target: { value: hostname },
  });
  fireEvent.click(screen.getByRole("button", { name: "Add target" }));
};

describe("AddTargetPage", () => {
  it("posts the hostname as typed and opens the new target", async () => {
    let body: unknown;
    server.use(
      http.post("/api/targets", async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(
          {
            id: "new-id",
            hostname: "example.com",
            verified: false,
            verified_at: null,
            created_at: "2026-12-19T00:00:00Z",
            verification: {
              record_type: "TXT",
              record_name: "_saturn-verify.example.com",
              record_value: "saturn-verify=x",
            },
          },
          { status: 201 },
        );
      }),
    );
    renderPage();

    submit("https://Example.com");

    expect(await screen.findByText("Target page")).toBeInTheDocument();
    expect(body).toEqual({
      hostname: "https://Example.com",
      authority_confirmed: true,
    });
  });

  it("shows target_exists on the hostname field", async () => {
    server.use(
      http.post("/api/targets", () =>
        HttpResponse.json(
          {
            error: {
              code: "target_exists",
              message: "You already added this target.",
              fields: null,
            },
          },
          { status: 409 },
        ),
      ),
    );
    renderPage();

    submit("www.example.com");

    expect(
      await screen.findByText("You already added this target."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Hostname")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("shows invalid_hostname on the hostname field", async () => {
    server.use(
      http.post("/api/targets", () =>
        HttpResponse.json(
          {
            error: {
              code: "invalid_hostname",
              message: "Invalid.",
              fields: { hostname: "Enter a valid hostname." },
            },
          },
          { status: 422 },
        ),
      ),
    );
    renderPage();

    submit("not a host");

    expect(
      await screen.findByText("Enter a valid hostname."),
    ).toBeInTheDocument();
  });
});
