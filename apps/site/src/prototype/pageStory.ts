import type { Meta, StoryObj } from "@storybook/react-vite";
import type { RequestHandler } from "msw";
import { userEvent, within } from "storybook/test";
import { applyStoryHandlers } from "./mockApi";
import { PageStoryFrame } from "./PageStoryFrame";

export type PageMeta = Meta<typeof PageStoryFrame>;
export type PageStory = StoryObj<PageMeta>;

/**
 * The one place that renders a page story. A page story sets its route and,
 * in `parameters.mockApi`, the API answers for its state. Light and dark come from
 * the theme switch in the Storybook toolbar.
 */
export const pageMeta = {
  component: PageStoryFrame,
  parameters: { layout: "fullscreen" },
  loaders: [
    async ({ parameters }) => {
      const storyHandlers: RequestHandler[] = parameters.mockApi ?? [];
      await applyStoryHandlers(storyHandlers);
    },
  ],
} satisfies PageMeta;

type Play = NonNullable<PageStory["play"]>;
type PlayContext = Parameters<Play>[0];

const page = ({ canvasElement }: PlayContext) => within(canvasElement);

/** Waits until the page shows the text, so a story fails when its state is not reached. */
export const shows =
  (text: string | RegExp): Play =>
  async (context) => {
    await page(context).findAllByText(text);
  };

/** Fails when the page offers a link or button with this name. */
export const hasNo =
  (role: "button" | "link", name: string): Play =>
  async (context) => {
    if (page(context).queryByRole(role, { name })) {
      throw new Error(`Expected no ${role} named "${name}"`);
    }
  };

/** Runs play steps one after the other. */
export const inOrder =
  (...steps: Play[]): Play =>
  async (context) => {
    for (const step of steps) await step(context);
  };

export const click =
  (role: "button" | "link" | "checkbox", name: string): Play =>
  async (context) => {
    await userEvent.click(await page(context).findByRole(role, { name }));
  };

export const fillIn =
  (label: string, value: string): Play =>
  async (context) => {
    await userEvent.type(await page(context).findByLabelText(label), value);
  };
