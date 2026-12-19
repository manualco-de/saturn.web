import { render, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { notAuthenticatedBody } from "./mocks/handlers/auth";
import { server } from "./mocks/server";

describe("App", () => {
  it("sends a signed-out visitor from the home route to the login page", async () => {
    server.use(
      http.get("/api/auth/me", () =>
        HttpResponse.json(notAuthenticatedBody, { status: 401 }),
      ),
    );
    render(<App />);
    expect(
      await screen.findByRole("heading", { name: "Log in" }),
    ).toBeInTheDocument();
  });
});
