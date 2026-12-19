import type { ErrorResponse } from "./types";

type ErrorDetails = ErrorResponse["error"];

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fields: ErrorDetails["fields"];

  constructor(
    status: number,
    code: string,
    message: string,
    fields: ErrorDetails["fields"] = null,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

const errorDetails = (body: unknown): ErrorDetails | null => {
  const details = (body as Partial<ErrorResponse> | null)?.error;
  return typeof details?.code === "string" &&
    typeof details.message === "string"
    ? details
    : null;
};

export const apiErrorFromBody = (status: number, body: unknown): ApiError => {
  const details = errorDetails(body);
  return details
    ? new ApiError(status, details.code, details.message, details.fields)
    : new ApiError(status, "unknown_error", "Something went wrong.");
};

export const networkError = (): ApiError =>
  new ApiError(0, "network_error", "Could not reach the server.");
