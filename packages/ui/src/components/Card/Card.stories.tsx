import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  args: { children: "Card content" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithTitle: Story = { args: { title: "Scan summary" } };
export const WithActions: Story = {
  args: { title: "Targets", actions: <Button size="sm">Add target</Button> },
};
export const WithFooter: Story = {
  args: { title: "Scan summary", footer: "Last scanned 2 hours ago" },
};
export const Full: Story = {
  args: {
    title: "Targets",
    actions: <Button size="sm">Add target</Button>,
    footer: "Last scanned 2 hours ago",
  },
};

export const Flush: Story = {
  args: { title: "Sites", flush: true, children: "Table or list content" },
};

export const NestedHeading: Story = {
  args: { title: "Details", headingLevel: 3 },
};
