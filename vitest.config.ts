import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const jsdomProject = (name: string, root: string) => ({
  plugins: [react()],
  test: {
    name,
    root,
    environment: "jsdom",
    setupFiles: ["../../vitest.setup.ts"],
  },
});

export default defineConfig({
  test: {
    projects: [
      jsdomProject("ui", "packages/ui"),
      jsdomProject("site", "apps/site"),
    ],
  },
});
