import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScoreBadge } from "./ScoreBadge";

const meta = {
  title: "Components/ScoreBadge",
  component: ScoreBadge,
  args: { grade: "A", score: 96, size: "sm" },
} satisfies Meta<typeof ScoreBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GradeA: Story = {};
export const GradeB: Story = { args: { grade: "B", score: 84 } };
export const GradeC: Story = { args: { grade: "C", score: 71 } };
export const GradeD: Story = { args: { grade: "D", score: 55 } };
export const GradeE: Story = { args: { grade: "E", score: 40 } };
export const GradeF: Story = { args: { grade: "F", score: 23 } };
export const Large: Story = { args: { size: "lg" } };
export const LargeGradeF: Story = {
  args: { grade: "F", score: 23, size: "lg" },
};
