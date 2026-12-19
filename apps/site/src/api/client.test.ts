import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "../mocks/server";
import { apiDelete, apiGet, apiPatch, apiPost } from "./client";
import { ApiError } from "./errors";

const unauthorized = () =>
  HttpResponse.json(
    { error: { code: "unauthorized", message: "Sign in.", fields: null } },
    { status: 401 },
  );

const countingHandler = (
  method: "get" | "post",
  path: string,
  respond: () => Response,
) => {
  const calls = { count: 0 };
  server.use(
    http[method](path, () => {
      calls.count += 1;
      return respond();
    }),
  );
  return calls;
};

const caught = async (promise: Promise<unknown>) => {
  try {
    await promise;
  } catch (error) {
    return error as ApiError;
  }
  throw new Error("Expected the request to fail.");
};

describe("request headers", () => {
  it("adds the CSRF header to writes only and always sends credentials", async () => {
    const seen: Record<string, { csrf: string | null; credentials: string }> =
      {};
    server.use(
      http.all("/api/*", ({ request }) => {
        seen[request.method] = {
          csrf: request.headers.get("X-Saturn-Csrf"),
          credentials: request.credentials,
        };
        return new HttpResponse(null, { status: 204 });
      }),
    );

    await apiGet("/api/health");
    await apiPost("/api/auth/logout");
    await apiPatch("/api/admin/checks/{key}", {
      params: { path: { key: "x" } },
      body: {},
    });
    await apiDelete("/api/targets/{id}", {
      params: { path: { id: "1" } },
    });

    expect(seen.GET?.csrf).toBeNull();
    for (const method of ["POST", "PATCH", "DELETE"]) {
      expect(seen[method]?.csrf).toBe("1");
    }
    for (const { credentials } of Object.values(seen)) {
      expect(credentials).toBe("include");
    }
  });
});

describe("errors", () => {
  it("turns an error envelope into an ApiError", async () => {
    server.use(
      http.get("/api/health", () =>
        HttpResponse.json(
          {
            error: {
              code: "validation_error",
              message: "Invalid.",
              fields: { hostname: "Enter a hostname." },
            },
          },
          { status: 422 },
        ),
      ),
    );

    const error = await caught(apiGet("/api/health"));

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 422,
      code: "validation_error",
      message: "Invalid.",
      fields: { hostname: "Enter a hostname." },
    });
  });

  it("turns a non-JSON error body into unknown_error", async () => {
    server.use(
      http.get(
        "/api/health",
        () => new HttpResponse("Bad gateway", { status: 502 }),
      ),
    );

    expect(await caught(apiGet("/api/health"))).toMatchObject({
      status: 502,
      code: "unknown_error",
    });
  });

  it("turns a network failure into network_error", async () => {
    server.use(http.get("/api/health", () => HttpResponse.error()));

    expect(await caught(apiGet("/api/health"))).toMatchObject({
      status: 0,
      code: "network_error",
    });
  });
});

describe("session refresh", () => {
  it("refreshes once and retries the request once", async () => {
    let allowed = false;
    const requests = countingHandler("get", "/api/health", () =>
      allowed ? HttpResponse.json({ status: "ok" }) : unauthorized(),
    );
    const refreshes = countingHandler("post", "/api/auth/refresh", () => {
      allowed = true;
      return new HttpResponse(null, { status: 204 });
    });

    expect(await apiGet("/api/health")).toEqual({ status: "ok" });
    expect(requests.count).toBe(2);
    expect(refreshes.count).toBe(1);
  });

  it("gives up when the refresh also returns 401", async () => {
    const requests = countingHandler("get", "/api/health", unauthorized);
    const refreshes = countingHandler(
      "post",
      "/api/auth/refresh",
      unauthorized,
    );

    expect(await caught(apiGet("/api/health"))).toMatchObject({ status: 401 });
    expect(requests.count).toBe(1);
    expect(refreshes.count).toBe(1);
  });

  it("shares one refresh between parallel 401s", async () => {
    let allowed = false;
    countingHandler("get", "/api/health", () =>
      allowed ? HttpResponse.json({ status: "ok" }) : unauthorized(),
    );
    const refreshes = countingHandler("post", "/api/auth/refresh", () => {
      allowed = true;
      return new HttpResponse(null, { status: 204 });
    });

    await Promise.all([
      apiGet("/api/health"),
      apiGet("/api/health"),
      apiGet("/api/health"),
    ]);

    expect(refreshes.count).toBe(1);
  });

  it("never retries a login request", async () => {
    const logins = countingHandler("post", "/api/auth/login", unauthorized);
    const refreshes = countingHandler(
      "post",
      "/api/auth/refresh",
      () => new HttpResponse(null, { status: 204 }),
    );

    const error = await caught(
      apiPost("/api/auth/login", { body: { email: "a@b.c", password: "x" } }),
    );

    expect(error.status).toBe(401);
    expect(logins.count).toBe(1);
    expect(refreshes.count).toBe(0);
  });
});
