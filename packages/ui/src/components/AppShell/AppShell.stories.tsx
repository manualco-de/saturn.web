import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "../Alert/Alert";
import { Logo } from "../Logo/Logo";
import { PageHeader } from "../PageHeader/PageHeader";
import { AppShell } from "./AppShell";
import { navItemClasses } from "./navItemClasses";

const meta = {
  title: "Components/AppShell",
  component: AppShell,
  parameters: { layout: "fullscreen" },
  args: {
    brand: <Logo />,
    nav: (
      <>
        <a
          href="/targets"
          aria-current="page"
          className={navItemClasses({ current: true })}
        >
          Sites
        </a>
        <a href="/admin" className={navItemClasses()}>
          Admin
        </a>
      </>
    ),
    userSlot: "jane@example.com",
    footer: "Saturn is an automated scanner, not a penetration test.",
    children: <PageHeader title="Sites" />,
  },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithBanner: Story = {
  args: {
    banner: <Alert tone="warning">Verify your email address.</Alert>,
  },
};
export const NarrowViewportMenuOpen: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { viewport: { defaultViewport: "mobile1" } },
  play: async ({ canvasElement }) => {
    canvasElement
      .querySelector<HTMLButtonElement>("button[aria-controls]")
      ?.click();
  },
};
