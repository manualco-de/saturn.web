import { GlobeIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  args: { title: "No sites yet" },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TitleOnly: Story = {};
export const WithDescription: Story = {
  args: { description: "Add a site to run your first scan." },
};
export const WithIcon: Story = {
  args: { description: "Add a site to run your first scan.", icon: GlobeIcon },
};
export const WithActions: Story = {
  args: {
    description: "Add a site to run your first scan.",
    icon: GlobeIcon,
    actions: <Button>Add a site</Button>,
  },
};
export const WithChildren: Story = {
  args: {
    icon: GlobeIcon,
    children: <p className="text-sm">Verification takes about a minute.</p>,
  },
};
export const PageLevelHeading: Story = { args: { headingLevel: 1 } };
