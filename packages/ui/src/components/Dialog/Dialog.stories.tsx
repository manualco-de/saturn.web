import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { Dialog } from "./Dialog";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  args: {
    open: true,
    onClose: () => {},
    title: "Delete this site?",
    children: "Its scans and reports will be removed.",
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    actions: <Button variant="secondary">Cancel</Button>,
  },
};

export const WithDangerAction: Story = {
  args: {
    actions: (
      <>
        <Button variant="secondary">Cancel</Button>
        <Button variant="danger">Delete site</Button>
      </>
    ),
  },
};
