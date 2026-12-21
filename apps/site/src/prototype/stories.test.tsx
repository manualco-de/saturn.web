import { composeStories } from "@storybook/react-vite";
import type { RequestHandler } from "msw";
import { describe, it, vi } from "vitest";
import { server } from "../mocks/server";

// The stories answer API calls through a service worker, which only a browser has.
vi.mock("./mockApi", () => ({
  applyStoryHandlers: async (storyHandlers: RequestHandler[]) =>
    server.use(...storyHandlers),
}));

type StoryModule = Parameters<typeof composeStories>[0];
type RunnableStory = { run: () => Promise<void> };

const storyModules = import.meta.glob<StoryModule>("../**/*.stories.tsx", {
  eager: true,
});

describe.each(Object.entries(storyModules))("%s", (_, storyModule) => {
  it.each(
    Object.entries(
      composeStories(storyModule) as Record<string, RunnableStory>,
    ),
  )("reaches the %s state", async (_name, Story) => {
    await Story.run();
  });
});
