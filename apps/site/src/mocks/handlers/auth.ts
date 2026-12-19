import { http, HttpResponse } from "msw";

export const authHandlers = [
  http.post("/api/auth/register", () =>
    HttpResponse.json({ status: "verification_sent" }, { status: 202 }),
  ),
  http.post("/api/auth/verify-email", () =>
    HttpResponse.json({ status: "verified" }),
  ),
];
