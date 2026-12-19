import { http, HttpResponse } from "msw";
import type { Target } from "../../api/types";

export const mockTargets: Target[] = [
  {
    id: "0b6f8c1e-5a3d-4f2b-8c9d-1e2f3a4b5c6d",
    hostname: "www.example.com",
    verified: true,
    verified_at: "2026-12-18T11:00:00Z",
    created_at: "2026-12-18T10:00:00Z",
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
    verification: {
      record_type: "TXT",
      record_name: "_saturn-verify.shop.example.org",
      record_value: "saturn-verify=b3RoZXJfdG9rZW5fZXhhbXBsZQ",
    },
  },
];

export const targetsHandlers = [
  http.get("/api/targets", () => HttpResponse.json(mockTargets)),
];
