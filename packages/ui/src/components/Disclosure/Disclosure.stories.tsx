import type { Meta, StoryObj } from "@storybook/react-vite";
import { Disclosure } from "./Disclosure";

const meta = {
  title: "Components/Disclosure",
  component: Disclosure,
  args: {
    summary: "Missing Content-Security-Policy header",
    children: "Add a Content-Security-Policy header to limit script sources.",
  },
} satisfies Meta<typeof Disclosure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OpenByDefault: Story = { args: { defaultOpen: true } };
export const SeverityEdge: Story = { args: { edge: "high" } };
export const ToneEdge: Story = { args: { edge: "success" } };
