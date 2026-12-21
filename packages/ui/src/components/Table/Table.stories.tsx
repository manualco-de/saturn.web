import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge";
import { Table, type TableColumn } from "./Table";

type Target = { id: string; domain: string; status: string; score: number };

const targets: Target[] = [
  { id: "1", domain: "example.com", status: "Verified", score: 92 },
  { id: "2", domain: "shop.example.org", status: "Pending", score: 64 },
  { id: "3", domain: "blog.example.net", status: "Verified", score: 78 },
];

const domainColumn: TableColumn<Target> = {
  key: "domain",
  header: "Domain",
  render: (row) => row.domain,
};
const statusColumn: TableColumn<Target> = {
  key: "status",
  header: "Status",
  render: (row) => row.status,
};
const scoreColumn: TableColumn<Target> = {
  key: "score",
  header: "Score",
  align: "end",
  render: (row) => row.score,
};
const columns = [domainColumn, statusColumn, scoreColumn];

const meta = {
  title: "Components/Table",
  component: Table<Target>,
  args: {
    columns,
    rows: targets,
    getRowKey: (row) => row.id,
    emptyMessage: "No targets yet",
    caption: "Targets",
  },
} satisfies Meta<typeof Table<Target>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { rows: [] } };
export const WithEmphasisLink: Story = {
  args: {
    columns: [
      {
        ...domainColumn,
        emphasis: true,
        render: (row) => <a href={`#${row.id}`}>{row.domain}</a>,
      },
      statusColumn,
      scoreColumn,
    ],
  },
};
export const WithBadgeCells: Story = {
  args: {
    columns: [
      domainColumn,
      {
        ...statusColumn,
        render: (row) => (
          <Badge tone={row.status === "Verified" ? "success" : "warning"}>
            {row.status}
          </Badge>
        ),
      },
      scoreColumn,
    ],
  },
};
