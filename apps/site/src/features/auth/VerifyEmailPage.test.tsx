import { screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { VerifyEmailPage } from "./VerifyEmailPage";

const recordVerifyRequests = (respond: () => Response) => {
  const bodies: unknown[] = [];
  server.use(
    http.post("/api/auth/verify-email", async ({ request }) => {
      bodies.push(await request.json());
      return respond();
    }),
  );
  return bodies;
};

describe("VerifyEmailPage", () => {
  it("posts the token once and shows the success message", async () => {
    const bodies = recordVerifyRequests(() =>
      HttpResponse.json({ status: "verified" }),
    );
    renderWithProviders(<VerifyEmailPage />, {
      route: "/verify-email?token=abc",
    });

    expect(
      await screen.findByText(/Your email is verified/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute(
      "href",
      "/login",
    );
    expect(bodies).toEqual([{ token: "abc" }]);
  });

  it("shows the error alert for an invalid token", async () => {
    recordVerifyRequests(() =>
      HttpResponse.json(
        {
          error: {
            code: "invalid_token",
            message: "Link is invalid.",
            fields: null,
          },
        },
        { status: 400 },
      ),
    );
    renderWithProviders(<VerifyEmailPage />, {
      route: "/verify-email?token=bad",
    });

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Link is invalid.",
    );
  });

  it("shows the error without a request when there is no token", () => {
    const bodies = recordVerifyRequests(() =>
      HttpResponse.json({ status: "verified" }),
    );
    renderWithProviders(<VerifyEmailPage />, { route: "/verify-email" });

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(bodies).toEqual([]);
  });
});
