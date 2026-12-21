import { http, HttpResponse } from "msw";
import type { ScanSummary, Target } from "../../api/types";

export const completedScan: ScanSummary = {
  id: "9a8b7c6d-5e4f-4a3b-2c1d-0e9f8a7b6c5d",
  target_id: "0b6f8c1e-5a3d-4f2b-8c9d-1e2f3a4b5c6d",
  tier: "passive",
  status: "completed",
  score: 42,
  grade: "F",
  created_at: "2026-12-18T10:05:00Z",
  started_at: "2026-12-18T10:05:05Z",
  finished_at: "2026-12-18T10:06:10Z",
};

export const mockTargets: Target[] = [
  {
    id: "0b6f8c1e-5a3d-4f2b-8c9d-1e2f3a4b5c6d",
    hostname: "www.example.com",
    verified: true,
    verified_at: "2026-12-18T11:00:00Z",
    created_at: "2026-12-18T10:00:00Z",
    latest_scan: completedScan,
    verification: {
      record_type: "TXT",
      record_name: "_saturn-verify.www.example.com",
      record_value: "saturn-verify=Q2x5Z1d0b2tlbl9leGFtcGxl",
    },
  },
  {
    id: "7d2e9a40-3b1c-4e5f-9a8b-6c7d8e9f0a1b",
    hostname: "shop.example.org",
    verified: false,
    verified_at: null,
    created_at: "2026-12-17T09:30:00Z",
    latest_scan: null,
    verification: {
      record_type: "TXT",
      record_name: "_saturn-verify.shop.example.org",
      record_value: "saturn-verify=b3RoZXJfdG9rZW5fZXhhbXBsZQ",
    },
  },
];

export const getMockTarget = (hostname: string): Target => {
  const target = mockTargets.find(
    (candidate) => candidate.hostname === hostname,
  );
  if (!target) throw new Error(`No mock target ${hostname}`);
  return target;
};

const findTarget = (id: string | readonly string[]) =>
  mockTargets.find((target) => target.id === id);

const notFound = () =>
  HttpResponse.json(
    {
      error: {
        code: "target_not_found",
        message: "Target not found.",
        fields: null,
      },
    },
    { status: 404 },
  );

export const targetsHandlers = [
  http.get("/api/targets", () => HttpResponse.json(mockTargets)),
  http.post("/api/targets", async ({ request }) => {
    const { hostname } = (await request.json()) as { hostname: string };
    return HttpResponse.json(
      {
        ...mockTargets[1],
        id: "c1d2e3f4-0000-4000-8000-000000000001",
        hostname,
      },
      { status: 201 },
    );
  }),
  http.get("/api/targets/:id", ({ params }) => {
    const target = findTarget(params.id as string);
    return target ? HttpResponse.json(target) : notFound();
  }),
  http.post("/api/targets/:id/verify", ({ params }) => {
    const target = findTarget(params.id as string);
    return target
      ? HttpResponse.json({
          ...target,
          verified: true,
          verified_at: "2026-12-19T00:00:00Z",
        })
      : notFound();
  }),
  http.delete("/api/targets/:id", ({ params }) =>
    findTarget(params.id as string)
      ? new HttpResponse(null, { status: 204 })
      : notFound(),
  ),
];
