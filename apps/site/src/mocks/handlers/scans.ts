import { http, HttpResponse } from "msw";
import type { ScanDetail, ScanSummary } from "../../api/types";
import { getMockTarget } from "./targets";

const verifiedTarget = getMockTarget("www.example.com");

export const completedScan: ScanSummary = {
  id: "9a8b7c6d-5e4f-4a3b-2c1d-0e9f8a7b6c5d",
  target_id: verifiedTarget.id,
  tier: "passive",
  status: "completed",
  score: 82,
  grade: "B",
  created_at: "2026-12-18T10:05:00Z",
  started_at: "2026-12-18T10:05:05Z",
  finished_at: "2026-12-18T10:06:10Z",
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
  report: null,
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
