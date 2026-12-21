import { http, HttpResponse } from "msw";
import type { User } from "../../api/types";

export const mockUser: User = {
  id: "6f1c2a4e-1d2b-4c3a-9e8f-0a1b2c3d4e5f",
  email: "owner@example.com",
  is_email_verified: true,
  is_admin: false,
  created_at: "2026-12-18T10:00:00Z",
};

export const notAuthenticatedBody = {
  error: {
    code: "not_authenticated",
    message: "Not authenticated.",
    fields: null,
  },
};

export const authHandlers = [
  http.post("/api/auth/register", () =>
    HttpResponse.json({ status: "verification_sent" }, { status: 202 }),
  ),
  http.post("/api/auth/resend-verification", () =>
    HttpResponse.json({ status: "verification_sent" }, { status: 202 }),
  ),
  http.post("/api/auth/forgot-password", () =>
    HttpResponse.json({ status: "reset_sent" }, { status: 202 }),
  ),
  http.post("/api/auth/reset-password", () =>
    HttpResponse.json({ status: "password_reset" }),
  ),
  http.post("/api/auth/verify-email", () =>
    HttpResponse.json({ status: "verified" }),
  ),
  http.post("/api/auth/login", () => HttpResponse.json(mockUser)),
  http.post("/api/auth/logout", () => new HttpResponse(null, { status: 204 })),
  http.get("/api/auth/me", () => HttpResponse.json(mockUser)),
  http.post("/api/auth/refresh", () =>
    HttpResponse.json(
      {
        error: {
          code: "invalid_refresh_token",
          message: "Invalid refresh token.",
          fields: null,
        },
      },
      { status: 401 },
    ),
  ),
];
