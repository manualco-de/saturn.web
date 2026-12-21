import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { label: "I confirm I am authorised to scan this site" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const WithHint: Story = {
  args: { hint: "We only scan sites you own" },
};
export const WithError: Story = { args: { error: "You must confirm this" } };
export const Disabled: Story = { args: { disabled: true } };
export const WithLink: Story = {
  args: {
    label: (
      <>
        I accept the <a href="/terms">terms of service</a>
      </>
    ),
  },
};
