import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const defaultApiUrl = "http://localhost:8000";

// `server.proxy` only applies to the dev server, so `vite build` and the tests are unaffected.
export default defineConfig(({ mode }) => {
  const apiUrl =
    loadEnv(mode, process.cwd(), "VITE_").VITE_API_URL || defaultApiUrl;
  return {
    plugins: [react(), tailwindcss()],
    server: { proxy: { "/api": { target: apiUrl, changeOrigin: false } } },
  };
});
