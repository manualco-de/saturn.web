import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { tone: "neutral", children: "Pending" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Info: Story = { args: { tone: "info", children: "Queued" } };
export const Success: Story = {
  args: { tone: "success", children: "Verified" },
};
export const Warning: Story = {
  args: { tone: "warning", children: "Expiring" },
};
export const Danger: Story = { args: { tone: "danger", children: "Failed" } };
