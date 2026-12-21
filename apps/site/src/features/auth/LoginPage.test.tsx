import { fireEvent, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import {
  Route,
  Routes,
  useLocation,
  type InitialEntry,
} from "react-router-dom";
import { describe, expect, it } from "vitest";
import { mockUser } from "../../mocks/handlers/auth";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { LoginPage } from "./LoginPage";

function Location() {
  const { pathname, search } = useLocation();
  return <p data-testid="location">{pathname + search}</p>;
}

const renderLogin = (route: InitialEntry) =>
  renderWithProviders(
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Location />} />
    </Routes>,
    { route },
  );

const submit = () => {
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "owner@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "a-long-enough-password" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Log in" }));
};

const loginFailure = (code: string, status: number) =>
  http.post("/api/auth/login", () =>
    HttpResponse.json(
      { error: { code, message: "Request failed.", fields: null } },
      { status },
    ),
  );

describe("LoginPage", () => {
  it("posts the credentials and goes to /targets", async () => {
    let body: unknown;
    server.use(
      http.post("/api/auth/login", async ({ request }) => {
        body = await request.json();
        return HttpResponse.json(mockUser);
      }),
    );
    renderLogin("/login");

    submit();

    expect(await screen.findByTestId("location")).toHaveTextContent("/targets");
    expect(body).toEqual({
      email: "owner@example.com",
      password: "a-long-enough-password",
    });
  });

  it("goes to a relative next path", async () => {
    renderLogin("/login?next=/targets/123");

    submit();

    expect(await screen.findByTestId("location")).toHaveTextContent(
      "/targets/123",
    );
  });

  it("ignores a next path that leaves the site", async () => {
    renderLogin("/login?next=//evil.example");

    submit();

    expect(await screen.findByTestId("location")).toHaveTextContent("/targets");
  });

  it("shows a message for wrong credentials", async () => {
    server.use(loginFailure("invalid_credentials", 401));
    renderLogin("/login");

    submit();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Email or password is incorrect.",
    );
  });

  it("asks the user to try later when rate limited", async () => {
    server.use(loginFailure("rate_limited", 429));
    renderLogin("/login");

    submit();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Too many attempts. Try again in a few minutes.",
    );
  });

  it("links to forgot password and sign up", () => {
    renderLogin("/login");

    expect(
      screen.getByRole("link", { name: "Forgot password?" }),
    ).toHaveAttribute("href", "/forgot-password");
    expect(
      screen.getByRole("link", { name: "Create an account" }),
    ).toHaveAttribute("href", "/signup");
  });

  it("shows the success notice after a password reset", () => {
    renderLogin({ pathname: "/login", state: { passwordReset: true } });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Your password was changed. Log in with the new one.",
    );
  });
});
