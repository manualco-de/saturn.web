import { composeStories } from "@storybook/react-vite";
import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

type StoryModule = Parameters<typeof composeStories>[0];

const storyModules = import.meta.glob<StoryModule>("./**/*.stories.tsx", {
  eager: true,
});

describe.each(Object.entries(storyModules))("%s", (_, storyModule) => {
  it.each(
    Object.entries(
      composeStories(storyModule) as Record<string, ComponentType>,
    ),
  )("renders the %s story", (_name, Story) => {
    const { container } = render(<Story />);
    expect(container).not.toBeEmptyDOMElement();
  });
});
