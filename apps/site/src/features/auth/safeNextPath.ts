const DEFAULT_PATH = "/targets";

// Only same-site relative paths are allowed, so `next` cannot redirect elsewhere.
export const safeNextPath = (next: string | null): string =>
  next && next.startsWith("/") && !next.startsWith("//") ? next : DEFAULT_PATH;
