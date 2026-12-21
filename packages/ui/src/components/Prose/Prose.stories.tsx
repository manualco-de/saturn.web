import type { Meta, StoryObj } from "@storybook/react-vite";
import { Prose } from "./Prose";

const meta = {
  title: "Components/Prose",
  component: Prose,
  args: {
    children: (
      <>
        <h2>Acceptable use</h2>
        <p>
          You may only scan sites you own. Read the <a href="/terms">terms</a>.
        </p>
        <ul>
          <li>Verify ownership first.</li>
          <li>Do not scan on behalf of others.</li>
        </ul>
      </>
    ),
  },
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
