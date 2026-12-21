import tailwindcss from "@tailwindcss/vite";
import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  // The page stories live with the pages in the site and show in the same Storybook.
  stories: [
    "../src/**/*.stories.tsx",
    "../../../apps/site/src/**/*.stories.tsx",
  ],
  // Holds the Mock Service Worker script that answers the page stories' API calls.
  staticDirs: ["./public"],
  framework: "@storybook/react-vite",
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, { plugins: [tailwindcss()] }),
};

export default config;
