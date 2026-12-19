import type { RequestHandler } from "msw";
import { authHandlers } from "./auth";

// Each feature adds one file of handlers and spreads it in here.
export const handlers: RequestHandler[] = [...authHandlers];
