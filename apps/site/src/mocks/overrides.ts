import { delay, http, HttpResponse } from "msw";
import { errorResponse } from "./errorResponse";

type Method = "get" | "post" | "patch" | "delete";

// Handlers a page story puts in front of the defaults to reach one state.
export const failing = (
  method: Method,
  path: string,
  ...error: Parameters<typeof errorResponse>
) => http[method](path, () => errorResponse(...error));

export const neverAnswering = (method: Method, path: string) =>
  http[method](path, async () => {
    await delay("infinite");
    return new HttpResponse(null);
  });

export const unreachable = (method: Method, path: string) =>
  http[method](path, () => HttpResponse.error());
