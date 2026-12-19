import type { RequestHandler } from "msw";
import { authHandlers } from "./auth";
import { targetsHandlers } from "./targets";

// Each feature adds one file of handlers and spreads it in here.
export const handlers: RequestHandler[] = [...authHandlers, ...targetsHandlers];
