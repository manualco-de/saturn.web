import createClient, {
  type ClientPathsWithMethod,
  type FetchResponse,
  type MaybeOptionalInit,
} from "openapi-fetch";
import { apiErrorFromBody, networkError } from "./errors";
import type { paths } from "./schema";

const REFRESH_PATH = "/api/auth/refresh";
const NEVER_RETRIED_PATHS = ["/api/auth/login", REFRESH_PATH];
const CSRF_METHODS = ["POST", "PUT", "PATCH", "DELETE"];

const withCsrfHeader = (request: Request): Request => {
  if (CSRF_METHODS.includes(request.method)) {
    request.headers.set("X-Saturn-Csrf", "1");
  }
  return request;
};

const send = async (request: Request): Promise<Response> => {
  try {
    return await fetch(withCsrfHeader(request));
  } catch {
    throw networkError();
  }
};

let pendingRefresh: Promise<boolean> | null = null;

// Concurrent 401s share one refresh call.
const refreshSession = (): Promise<boolean> => {
  pendingRefresh ??= send(
    new Request(new URL(REFRESH_PATH, location.origin), {
      method: "POST",
      credentials: "include",
    }),
  )
    .then((response) => response.ok)
    .finally(() => {
      pendingRefresh = null;
    });
  return pendingRefresh;
};

const sendWithSessionRefresh = async (request: Request): Promise<Response> => {
  const retry = request.clone();
  const response = await send(request);
  const canRetry =
    response.status === 401 &&
    !NEVER_RETRIED_PATHS.includes(new URL(request.url).pathname);
  if (canRetry && (await refreshSession())) {
    return send(retry);
  }
  return response;
};

// openapi-fetch builds a Request from the "/" base URL, which needs an origin.
const client = createClient<paths>({
  baseUrl: location.origin,
  credentials: "include",
  fetch: sendWithSessionRefresh,
});

type Method = "get" | "post" | "put" | "patch" | "delete";
type Path<M extends Method> = ClientPathsWithMethod<typeof client, M>;
type InitParam<Init> = Record<string, never> extends Init ? [Init?] : [Init];
type Settled = { data?: unknown; error?: unknown; response: Response };

// The success body of a call, typed from the schema.
type Data<P extends keyof paths, M extends Method> = Extract<
  FetchResponse<
    NonNullable<paths[P][M & keyof paths[P]]>,
    MaybeOptionalInit<paths[P], M>,
    "application/json"
  >,
  { data: unknown }
>["data"];

const unwrap = <T>({ data, error, response }: Settled): T => {
  if (response.ok) return data as T;
  throw apiErrorFromBody(response.status, error);
};

export const apiGet = async <P extends Path<"get">>(
  path: P,
  ...init: InitParam<MaybeOptionalInit<paths[P], "get">>
) => unwrap<Data<P, "get">>(await client.GET(path, ...(init as [never])));

export const apiPost = async <P extends Path<"post">>(
  path: P,
  ...init: InitParam<MaybeOptionalInit<paths[P], "post">>
) => unwrap<Data<P, "post">>(await client.POST(path, ...(init as [never])));

export const apiPatch = async <P extends Path<"patch">>(
  path: P,
  ...init: InitParam<MaybeOptionalInit<paths[P], "patch">>
) => unwrap<Data<P, "patch">>(await client.PATCH(path, ...(init as [never])));

export const apiDelete = async <P extends Path<"delete">>(
  path: P,
  ...init: InitParam<MaybeOptionalInit<paths[P], "delete">>
) => unwrap<Data<P, "delete">>(await client.DELETE(path, ...(init as [never])));
