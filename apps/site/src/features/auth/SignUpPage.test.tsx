import { fireEvent, screen, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { SignUpPage } from "./SignUpPage";

const errorBody = (code: string, fields: Record<string, string> | null) => ({
  error: { code, message: "Request failed.", fields },
});

const submit = (email: string, password: string) => {
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: email },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: password },
  });
  fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
};

describe("SignUpPage", () => {
  it("posts the details and shows the check-your-inbox message", async () => {
    let body: unknown;
    server.use(
      http.post("/api/auth/register", async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(
          { status: "verification_sent" },
          { status: 202 },
        );
      }),
    );
    renderWithProviders(<SignUpPage />);

    submit("owner@example.com", "a-long-enough-password");

    expect(
      await screen.findByText("Check your inbox for a verification link"),
    ).toBeInTheDocument();
    expect(body).toEqual({
      email: "owner@example.com",
      password: "a-long-enough-password",
      accepted_terms: true,
      terms_version: "pending",
    });
  });

  it("rejects an 11-character password without sending a request", () => {
    let requests = 0;
    server.use(
      http.post("/api/auth/register", () => {
        requests += 1;
        return HttpResponse.json(
          { status: "verification_sent" },
          { status: 202 },
        );
      }),
    );
    renderWithProviders(<SignUpPage />);

    submit("owner@example.com", "12345678901");

    expect(
      screen.getByText("Use 12 to 128 characters.", {
        selector: "p[id$=-error]",
      }),
    ).toBeInTheDocument();
    expect(requests).toBe(0);
  });

  it("shows a validation message on its field", async () => {
    server.use(
      http.post("/api/auth/register", () =>
        HttpResponse.json(
          errorBody("validation_error", { email: "Enter a valid email." }),
          { status: 422 },
        ),
      ),
    );
    renderWithProviders(<SignUpPage />);

    submit("nope", "a-long-enough-password");

    expect(await screen.findByLabelText("Email")).toHaveAccessibleDescription(
      "Enter a valid email.",
    );
  });

  it("shows a danger alert when rate limited", async () => {
    server.use(
      http.post("/api/auth/register", () =>
        HttpResponse.json(errorBody("rate_limited", null), { status: 429 }),
      ),
    );
    renderWithProviders(<SignUpPage />);

    submit("owner@example.com", "a-long-enough-password");

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Request failed."),
    );
  });
});
