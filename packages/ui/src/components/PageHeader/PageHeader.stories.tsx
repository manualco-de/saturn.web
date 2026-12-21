import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { PageHeader } from "./PageHeader";

const meta = {
  title: "Components/PageHeader",
  component: PageHeader,
  args: { title: "Targets" },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TitleOnly: Story = {};
export const WithDescription: Story = {
  args: { description: "Sites you have verified and can scan." },
};
export const WithActions: Story = {
  args: {
    description: "Sites you have verified and can scan.",
    actions: <Button>Add target</Button>,
  },
};
export const WithBreadcrumbsAndMonoTitle: Story = {
  args: {
    title: "example.com",
    mono: true,
    breadcrumbs: <a href="/sites">Sites</a>,
  },
};
