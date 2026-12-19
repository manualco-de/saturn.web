import {
  Alert,
  Badge,
  buttonClasses,
  PageHeader,
  Spinner,
  Table,
  type TableColumn,
} from "@saturn/ui";
import { Link } from "react-router-dom";
import type { Target } from "../../api/types";
import { useTargets } from "./hooks";

const columns: TableColumn<Target>[] = [
  {
    key: "hostname",
    header: "Hostname",
    render: (target) => (
      <Link to={`/targets/${target.id}`}>{target.hostname}</Link>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (target) =>
      target.verified ? (
        <Badge tone="success">Verified</Badge>
      ) : (
        <Badge tone="warning">Not verified</Badge>
      ),
  },
  {
    key: "added",
    header: "Added",
    render: (target) =>
      new Date(target.created_at).toLocaleDateString("en-GB", {
        timeZone: "UTC",
      }),
  },
];

export function TargetsPage() {
  const { data: targets = [], error, isPending } = useTargets();

  return (
    <main className="mx-auto max-w-4xl p-6">
      <PageHeader
        title="Targets"
        actions={
          <Link to="/targets/new" className={buttonClasses()}>
            Add target
          </Link>
        }
      />
      {error && <Alert tone="danger">Could not load your targets.</Alert>}
      {isPending && <Spinner />}
      {!isPending && !error && targets.length === 0 && (
        <p className="text-content-muted">
          You have no targets yet. <Link to="/targets/new">Add target</Link>
        </p>
      )}
      {targets.length > 0 && (
        <Table
          columns={columns}
          rows={targets}
          getRowKey={(target) => target.id}
          emptyMessage=""
          caption="Targets"
        />
      )}
    </main>
  );
}
