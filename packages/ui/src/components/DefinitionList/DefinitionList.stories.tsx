import type { Meta, StoryObj } from "@storybook/react-vite";
import { DefinitionList } from "./DefinitionList";

const meta = {
  title: "Components/DefinitionList",
  component: DefinitionList,
  args: {
    items: [
      { term: "Hostname", value: "example.com" },
      { term: "Scanned", value: "21 December 2026" },
    ],
  },
} satisfies Meta<typeof DefinitionList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const MonoAndCopyable: Story = {
  args: {
    items: [
      {
        term: "TXT record name",
        value: "_saturn-verify.example.com",
        mono: true,
        copyable: true,
      },
      {
        term: "TXT record value",
        value: "saturn-verification=abc123",
        mono: true,
        copyable: true,
      },
    ],
  },
};
