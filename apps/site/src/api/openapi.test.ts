import SwaggerParser from "@apidevtools/swagger-parser";
import { describe, expect, it } from "vitest";
import openapi from "./openapi.json";

type Document = Parameters<typeof SwaggerParser.validate>[0];

const operations = (
  Object.entries(openapi.paths) as [string, Record<string, object>][]
).flatMap(([path, methods]) =>
  Object.keys(methods).map((method) => `${method.toUpperCase()} ${path}`),
);

describe("openapi snapshot", () => {
  it("is a valid OpenAPI document", async () => {
    await expect(
      SwaggerParser.validate(structuredClone(openapi) as unknown as Document),
    ).resolves.toBeDefined();
  });

  it("contains every endpoint of the plans", () => {
    expect(operations.sort()).toEqual(
      [
        "GET /api/health",
        "POST /api/auth/register",
        "POST /api/auth/verify-email",
        "POST /api/auth/resend-verification",
        "POST /api/auth/forgot-password",
        "POST /api/auth/reset-password",
        "POST /api/auth/login",
        "POST /api/auth/refresh",
        "POST /api/auth/logout",
        "GET /api/auth/me",
        "GET /api/targets",
        "POST /api/targets",
        "GET /api/targets/{id}",
        "DELETE /api/targets/{id}",
        "POST /api/targets/{id}/verify",
        "POST /api/targets/{id}/scans",
        "GET /api/targets/{id}/scans",
        "GET /api/scans/{id}",
        "GET /api/scan-quota",
        "POST /api/pentest-enquiries",
        "GET /api/admin/checks",
        "PATCH /api/admin/checks/{key}",
        "POST /api/admin/checks/import",
      ].sort(),
    );
  });

  it("points every error status at the shared error envelope", () => {
    const paths = Object.values(openapi.paths) as Record<
      string,
      { responses: Record<string, unknown> }
    >[];
    const errors = paths
      .flatMap((methods) => Object.values(methods))
      .flatMap((operation) => Object.entries(operation.responses))
      .filter(([status]) => Number(status) >= 400);
    expect(errors.length).toBeGreaterThan(0);
    for (const [, response] of errors) {
      expect(JSON.stringify(response)).toContain(
        "#/components/schemas/ErrorResponse",
      );
    }
  });
});
