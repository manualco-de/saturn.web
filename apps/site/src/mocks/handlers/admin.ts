import { http, HttpResponse } from "msw";
import type { CheckItem, CheckUpdate } from "../../api/types";

const baseCheck: CheckItem = {
  key: "missing-csp",
  title: "No Content-Security-Policy header",
  category: "headers",
  kind: "rule",
  tier: "passive",
  severity: "medium",
  status: "enabled",
  explanation: "Without a Content-Security-Policy, scripts can run freely.",
  fix_prompt: "My site at {url} sends no Content-Security-Policy header.",
  definition: { type: "header", name: "Content-Security-Policy" },
  version: 3,
  updated_at: "2026-12-18T10:00:00Z",
};

export const enabledCheck = baseCheck;

export const disabledCheck: CheckItem = {
  ...baseCheck,
  key: "weak-tls",
  title: "Weak TLS version offered",
  category: "tls",
  severity: "high",
  status: "disabled",
};

export const draftCheck: CheckItem = {
  ...baseCheck,
  key: "open-admin-path",
  title: "Admin path exposed",
  category: "exposure",
  tier: "verified",
  severity: "low",
  status: "draft",
};

export const mockChecks: CheckItem[] = [
  enabledCheck,
  disabledCheck,
  draftCheck,
];

export const adminHandlers = [
  http.get("/api/admin/checks", () => HttpResponse.json(mockChecks)),
  http.patch("/api/admin/checks/:key", async ({ params, request }) => {
    const update = (await request.json()) as CheckUpdate;
    const check = mockChecks.find(({ key }) => key === params.key);
    return HttpResponse.json({ ...check, ...update });
  }),
];
