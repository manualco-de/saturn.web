import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const jsdomProject = (
  name: string,
  root: string,
  extraSetupFiles: string[] = [],
) => ({
  plugins: [react()],
  test: {
    name,
    root,
    environment: "jsdom",
    setupFiles: ["../../vitest.setup.ts", ...extraSetupFiles],
  },
});

export default defineConfig({
  test: {
    projects: [
      jsdomProject("ui", "packages/ui"),
      jsdomProject("site", "apps/site", ["src/test/setup.ts"]),
      {
        test: {
          name: "tools",
          environment: "node",
          include: ["*.test.ts"],
        },
      },
    ],
  },
});
