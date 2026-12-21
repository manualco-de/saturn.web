import { HttpResponse } from "msw";
import type { ErrorResponse } from "../api/types";

export const errorResponse = (
  status: number,
  code: string,
  message: string,
  fields: ErrorResponse["error"]["fields"] = null,
) => HttpResponse.json({ error: { code, message, fields } }, { status });
