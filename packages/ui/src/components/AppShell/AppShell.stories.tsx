import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "../Alert/Alert";
import { PageHeader } from "../PageHeader/PageHeader";
import { AppShell } from "./AppShell";

const meta = {
  title: "Components/AppShell",
  component: AppShell,
  args: {
    brand: "Saturn",
    nav: (
      <>
        <a href="/targets">Targets</a>
        <a href="/scans">Scans</a>
      </>
    ),
    userSlot: "jane@example.com",
    children: <PageHeader title="Targets" />,
  },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithNavAndUser: Story = {};
export const WithBanner: Story = {
  args: {
    banner: <Alert tone="warning">Verify your email address.</Alert>,
  },
};
export const WithFooter: Story = {
  args: { footer: "Saturn scans only sites you own." },
};
export const ProseWidthWithoutNav: Story = {
  args: { nav: undefined, width: "prose" },
};
