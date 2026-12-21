import type { Meta, StoryObj } from "@storybook/react-vite";
import { Steps } from "./Steps";

const items = [
  { title: "Add a site", content: "Enter the address you own." },
  { title: "Verify ownership", content: "Add the DNS record we give you." },
  { title: "Run a scan", content: "We check the site and score it." },
];

const meta = {
  title: "Components/Steps",
  component: Steps,
  args: { items },
} satisfies Meta<typeof Steps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};
export const Horizontal: Story = { args: { orientation: "horizontal" } };
export const VerticalInProgress: Story = { args: { current: 1 } };
export const HorizontalInProgress: Story = {
  args: { orientation: "horizontal", current: 1 },
};
export const AllButLast: Story = { args: { current: 2 } };
