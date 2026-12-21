import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "./TextField";

const meta = {
  title: "Components/TextField",
  component: TextField,
  args: { label: "Email", type: "email" },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: "We never share your email" } };
export const WithError: Story = { args: { error: "Enter a valid email" } };
export const Disabled: Story = { args: { disabled: true } };
export const Password: Story = {
  args: { label: "Password", type: "password" },
};
export const Large: Story = { args: { fieldSize: "lg" } };
export const Mono: Story = {
  args: { label: "Hostname", type: "text", mono: true },
};
