import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeBlock } from "./CodeBlock";

const meta = {
  title: "Components/CodeBlock",
  component: CodeBlock,
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ShortValue: Story = {
  args: { value: "saturn-verify=3f9a1c7e5b" },
};

export const WithLabel: Story = {
  args: { label: "TXT record", value: "saturn-verify=3f9a1c7e5b" },
};

export const LongWrappedPrompt: Story = {
  args: {
    wrap: true,
    label: "Fix prompt",
    copyLabel: "Copy prompt",
    value:
      "Add a Content-Security-Policy header to every response of this application. Start with default-src 'self', list each external script and style source you find in the templates, and report any inline script that needs a nonce before you change anything.",
  },
};

export const Collapsed: Story = {
  args: {
    label: "Response headers",
    collapsedLines: 2,
    value: "Server: nginx\nX-Frame-Options: DENY\nVia: 1.1 proxy\nAge: 12",
  },
};
