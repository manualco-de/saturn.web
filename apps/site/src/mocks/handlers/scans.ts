import { http, HttpResponse } from "msw";
import type { Report, ScanDetail, ScanSummary } from "../../api/types";
import { getMockTarget } from "./targets";

const verifiedTarget = getMockTarget("www.example.com");

export const completedScan: ScanSummary = {
  id: "9a8b7c6d-5e4f-4a3b-2c1d-0e9f8a7b6c5d",
  target_id: verifiedTarget.id,
  tier: "passive",
  status: "completed",
  score: 42,
  grade: "F",
  created_at: "2026-12-18T10:05:00Z",
  started_at: "2026-12-18T10:05:05Z",
  finished_at: "2026-12-18T10:06:10Z",
};

export const completedReport: Report = {
  score: 42,
  grade: "F",
  checks_total: 21,
  checks_passed: 14,
  severity_counts: { critical: 1, high: 0, medium: 4, low: 2, info: 0 },
  category_scores: [
    { category: "headers", label: "security headers", score: 88 },
    { category: "secrets", label: "secrets in front-end code", score: 75 },
  ],
  summary: {
    headline:
      "Grade F (42/100). Your site has critical exposures that need immediate attention.",
    counts:
      "We ran 21 checks: 14 passed, and we found 1 critical, 4 medium and 2 low issues.",
    top_priorities: [
      "Stripe secret key exposed: A live Stripe secret key is visible in your JavaScript.",
    ],
    strongest_area: "Your strongest area is security headers (88/100).",
    weakest_area: "Your weakest area is secrets in front-end code (75/100).",
    not_covered:
      "Not covered by this scan: access control between users, business logic, and anything behind your login. These need a manual penetration test.",
  },
  findings: [
    {
      id: "1d2e3f4a-5b6c-4d7e-8f9a-0b1c2d3e4f5a",
      check_key: "stripe-secret-key-exposed",
      title: "Stripe secret key exposed",
      category: "secrets",
      severity: "critical",
      explanation:
        "A live Stripe secret key is visible in your JavaScript. Anyone can use it to charge cards and read your customers.",
      fix_prompt: "My site at https://www.example.com/assets/app.js ...",
      evidence: [
        { url: "https://www.example.com/assets/app.js", match: "sk_l…9fQ2" },
      ],
    },
  ],
  combined_fix_prompt:
    "My site at https://www.example.com has these security issues, listed from most to least severe. Fix each one:\n1. ...",
};

export const failedScan: ScanSummary = {
  id: "1f2e3d4c-5b6a-4978-8695-a4b3c2d1e0f9",
  target_id: verifiedTarget.id,
  tier: "passive",
  status: "failed",
  score: null,
  grade: null,
  created_at: "2026-12-17T08:00:00Z",
  started_at: "2026-12-17T08:00:05Z",
  finished_at: "2026-12-17T08:00:30Z",
};

export const mockScans: ScanSummary[] = [completedScan, failedScan];

const toDetail = (scan: ScanSummary): ScanDetail => ({
  ...scan,
  hostname: verifiedTarget.hostname,
  error: scan.status === "failed" ? "The site could not be reached." : null,
  report: scan.status === "completed" ? completedReport : null,
});

const errorResponse = (status: number, code: string, message: string) =>
  HttpResponse.json({ error: { code, message, fields: null } }, { status });

export const scansHandlers = [
  http.get("/api/targets/:id/scans", ({ params }) =>
    HttpResponse.json(mockScans.filter((scan) => scan.target_id === params.id)),
  ),
  http.post("/api/targets/:id/scans", ({ params }) =>
    HttpResponse.json(
      {
        ...completedScan,
        id: "c1d2e3f4-0000-4000-8000-000000000002",
        target_id: params.id as string,
        status: "queued",
        score: null,
        grade: null,
        started_at: null,
        finished_at: null,
      } satisfies ScanSummary,
      { status: 201 },
    ),
  ),
  http.get("/api/scans/:id", ({ params }) => {
    const scan = mockScans.find((candidate) => candidate.id === params.id);
    return scan
      ? HttpResponse.json(toDetail(scan))
      : errorResponse(404, "scan_not_found", "Scan not found.");
  }),
];
