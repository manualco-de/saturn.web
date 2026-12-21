import { screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { RequireAuth } from "../features/auth/RequireAuth";
import { notAuthenticatedBody } from "../mocks/handlers/auth";
import { server } from "../mocks/server";
import { renderWithProviders } from "../test/render";
import { NotFoundPage } from "./NotFoundPage";
import { PublicLayout } from "./PublicLayout";

const renderUnknownPath = () =>
  renderWithProviders(
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>,
    { route: "/nowhere" },
  );

describe("Not found page", () => {
  it("offers log in and sign up to a signed-out visitor", async () => {
    server.use(
      http.get("/api/auth/me", () =>
        HttpResponse.json(notAuthenticatedBody, { status: 401 }),
      ),
    );
    renderUnknownPath();

    expect(
      await screen.findByRole("heading", {
        name: "We could not find that page",
      }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/signup");
    expect(screen.getAllByRole("link", { name: "Log in" })).not.toHaveLength(0);
    expect(screen.queryByRole("link", { name: "Go to your sites" })).toBeNull();
  });

  it("offers a way back to the sites to a signed-in user", async () => {
    renderUnknownPath();

    expect(
      await screen.findByRole("link", { name: "Go to your sites" }),
    ).toHaveAttribute("href", "/targets");
    expect(
      screen.queryByRole("link", { name: "Create an account" }),
    ).toBeNull();
  });

  it("shows the text and no buttons while the session is checked", () => {
    renderUnknownPath();

    expect(
      screen.getByText(/the page may belong to another account/),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Go to your sites" })).toBeNull();
  });
});

describe("Site shell", () => {
  it("has one main, one main navigation and one footer with the legal links on a signed-in page", async () => {
    renderWithProviders(
      <Routes>
        <Route element={<RequireAuth />}>
          <Route path="/targets" element={<h1>Sites page</h1>} />
        </Route>
      </Routes>,
      { route: "/targets" },
    );

    await screen.findByText("Sites page");
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(
      screen.getByRole("navigation", { name: "Main" }),
    ).toBeInTheDocument();
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent(
      "Saturn is an automated scanner, not a penetration test.",
    );
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      "/terms",
    );
    expect(screen.getByRole("link", { name: "Report abuse" })).toHaveAttribute(
      "href",
      "/abuse",
    );
  });
});
