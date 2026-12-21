import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { Alert } from "./Alert";

const meta = {
  title: "Components/Alert",
  component: Alert,
  args: { tone: "info", children: "Your scan has been queued." },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};
export const Success: Story = {
  args: { tone: "success", children: "Ownership verified." },
};
export const Warning: Story = {
  args: { tone: "warning", children: "The scan took longer than expected." },
};
export const Danger: Story = {
  args: { tone: "danger", children: "We could not reach your site." },
};
export const WithTitle: Story = { args: { title: "Scan queued" } };
export const WithActions: Story = {
  args: {
    tone: "danger",
    title: "Scan failed",
    actions: <Button size="sm">Try again</Button>,
  },
};
