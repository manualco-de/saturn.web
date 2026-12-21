import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { TextField } from "../TextField/TextField";
import { AuthLayout } from "./AuthLayout";

const meta = {
  title: "Components/AuthLayout",
  component: AuthLayout,
  parameters: { layout: "fullscreen" },
  args: {
    brand: "Saturn",
    tagline: "See what your site shows the internet.",
    facts: [
      "Checks only what anyone can see from outside.",
      "Plain-language findings, each with a fix prompt for your AI coding tool.",
      "Not a penetration test. Every report says what was not tested.",
    ],
    footer: (
      <>
        <a href="/terms">Terms</a> · <a href="/abuse">Report abuse</a>
      </>
    ),
    children: (
      <form className="space-y-4">
        <TextField label="Email" name="email" />
        <Button type="submit">Log in</Button>
      </form>
    ),
  },
} satisfies Meta<typeof AuthLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongForm: Story = {
  args: {
    children: (
      <form className="space-y-4">
        {["Email", "Password", "Confirm password", "Company", "Role"].map(
          (label) => (
            <TextField key={label} label={label} name={label} />
          ),
        )}
        <Button type="submit">Sign up</Button>
      </form>
    ),
  },
};

export const NarrowViewport: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
