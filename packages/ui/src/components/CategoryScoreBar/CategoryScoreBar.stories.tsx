import type { Meta, StoryObj } from "@storybook/react-vite";
import { CategoryScoreBar } from "./CategoryScoreBar";

const meta = {
  title: "Components/CategoryScoreBar",
  component: CategoryScoreBar,
  args: { label: "Security headers", score: 45 },
} satisfies Meta<typeof CategoryScoreBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { args: { score: 0 } };
export const Partial: Story = {};
export const Full: Story = { args: { score: 100 } };
