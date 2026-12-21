import { fireEvent, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import type { User } from "../../api/types";
import { mockUser, notAuthenticatedBody } from "../../mocks/handlers/auth";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { RequireAuth } from "./RequireAuth";

function Location() {
  const { pathname, search } = useLocation();
  return <p data-testid="location">{pathname + search}</p>;
}

const renderGuarded = (route = "/targets?page=2") =>
  renderWithProviders(
    <Routes>
      <Route path="/login" element={<Location />} />
      <Route element={<RequireAuth />}>
        <Route path="/targets" element={<h1>Targets page</h1>} />
      </Route>
    </Routes>,
    { route },
  );

const signedInAs = (overrides: Partial<User>) =>
  server.use(
    http.get("/api/auth/me", () =>
      HttpResponse.json({ ...mockUser, ...overrides }),
    ),
  );

describe("RequireAuth", () => {
  it("redirects a signed-out visitor to the login page with the next path", async () => {
    server.use(
      http.get("/api/auth/me", () =>
        HttpResponse.json(notAuthenticatedBody, { status: 401 }),
      ),
    );
    renderGuarded();

    expect(await screen.findByTestId("location")).toHaveTextContent(
      "/login?next=%2Ftargets%3Fpage%3D2",
    );
  });

  it("shows the Targets link and no Admin link to a non-admin", async () => {
    renderGuarded();

    expect(await screen.findByText("Targets page")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sites" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Admin" })).toBeNull();
    expect(screen.getByText("owner@example.com")).toBeInTheDocument();
  });

  it("marks the Sites link as the current page on /targets", async () => {
    renderGuarded("/targets");

    expect(await screen.findByRole("link", { name: "Sites" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("shows the Admin link to an admin", async () => {
    signedInAs({ is_admin: true });
    renderGuarded();

    expect(
      await screen.findByRole("link", { name: "Admin" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sites" })).toBeInTheDocument();
  });

  it("shows the verify-email banner to an unverified user", async () => {
    signedInAs({ is_email_verified: false });
    renderGuarded();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Verify your email to start scans.",
    );
  });

  it("shows no banner to a verified user", async () => {
    renderGuarded();

    await screen.findByText("Targets page");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("logs out and lands on the login page", async () => {
    let loggedOut = false;
    server.use(
      http.post("/api/auth/logout", () => {
        loggedOut = true;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    renderGuarded("/targets");

    fireEvent.click(await screen.findByRole("button", { name: "Log out" }));

    expect(await screen.findByTestId("location")).toHaveTextContent(
      /^\/login$/,
    );
    expect(loggedOut).toBe(true);
  });
});
