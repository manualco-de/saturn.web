import type { Meta, StoryObj } from "@storybook/react-vite";
import { buttonClasses } from "../Button/buttonClasses";
import { Logo } from "../Logo/Logo";
import { Prose } from "../Prose/Prose";
import { PublicShell } from "./PublicShell";

const meta = {
  title: "Components/PublicShell",
  component: PublicShell,
  parameters: { layout: "fullscreen" },
  args: {
    brand: <Logo />,
    footer: "Saturn is an automated scanner, not a penetration test.",
    children: (
      <Prose>
        <h1>Terms</h1>
        <p>Saturn scans only sites you own.</p>
      </Prose>
    ),
  },
} satisfies Meta<typeof PublicShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignedOut: Story = {
  args: {
    actions: (
      <div className="flex items-center gap-2">
        <a
          href="/login"
          className={buttonClasses({ variant: "ghost", size: "sm" })}
        >
          Log in
        </a>
        <a href="/signup" className={buttonClasses({ size: "sm" })}>
          Sign up
        </a>
      </div>
    ),
  },
};
export const SignedIn: Story = {
  args: {
    actions: (
      <a
        href="/targets"
        className={buttonClasses({ variant: "secondary", size: "sm" })}
      >
        Your sites
      </a>
    ),
  },
};
export const ProseWidth: Story = {
  args: { ...SignedOut.args, width: "prose" },
};
