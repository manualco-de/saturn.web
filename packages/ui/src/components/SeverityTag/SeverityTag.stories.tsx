import type { Meta, StoryObj } from "@storybook/react-vite";
import { SeverityTag } from "./SeverityTag";

const meta = {
  title: "Components/SeverityTag",
  component: SeverityTag,
  args: { severity: "critical" },
} satisfies Meta<typeof SeverityTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Critical: Story = {};
export const High: Story = { args: { severity: "high" } };
export const Medium: Story = { args: { severity: "medium" } };
export const Low: Story = { args: { severity: "low" } };
export const Info: Story = { args: { severity: "info" } };
