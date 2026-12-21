import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScoreRing } from "./ScoreRing";

const meta = {
  title: "Components/ScoreRing",
  component: ScoreRing,
  args: { grade: "A", score: 96 },
} satisfies Meta<typeof ScoreRing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GradeA: Story = {};
export const GradeB: Story = { args: { grade: "B", score: 84 } };
export const GradeC: Story = { args: { grade: "C", score: 71 } };
export const GradeD: Story = { args: { grade: "D", score: 55 } };
export const GradeE: Story = { args: { grade: "E", score: 40 } };
export const GradeF: Story = { args: { grade: "F", score: 23 } };
export const Zero: Story = { args: { grade: "F", score: 0 } };
export const Full: Story = { args: { grade: "A", score: 100 } };
