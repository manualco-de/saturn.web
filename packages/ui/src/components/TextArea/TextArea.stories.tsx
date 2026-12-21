import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextArea } from "./TextArea";

const meta = {
  title: "Components/TextArea",
  component: TextArea,
  args: { label: "Message" },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: "Tell us about your site" } };
export const WithError: Story = { args: { error: "Enter a message" } };
export const Disabled: Story = { args: { disabled: true } };
export const Large: Story = { args: { fieldSize: "lg" } };
export const TallRows: Story = { args: { rows: 8 } };
