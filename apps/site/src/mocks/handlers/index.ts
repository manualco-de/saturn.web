import type { RequestHandler } from "msw";
import { adminHandlers } from "./admin";
import { authHandlers } from "./auth";
import { scansHandlers } from "./scans";
import { targetsHandlers } from "./targets";

// Each feature adds one file of handlers and spreads it in here.
export const handlers: RequestHandler[] = [
  ...authHandlers,
  ...targetsHandlers,
  ...scansHandlers,
  ...adminHandlers,
];
