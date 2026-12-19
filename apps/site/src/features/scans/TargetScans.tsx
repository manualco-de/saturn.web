import { Alert, Button, Spinner, Table, type TableColumn } from "@saturn/ui";
import { Link, useNavigate } from "react-router-dom";
import { ApiError } from "../../api/errors";
import type { ScanSummary, Target } from "../../api/types";
import { useStartScan, useTargetScans } from "./hooks";
import { ScanScore } from "./ScanScore";
import { scanStatusBadge } from "./status";

const START_ERROR_MESSAGES: Record<string, string> = {
  email_not_verified: "Verify your email address before starting a scan.",
  target_not_verified:
    "Verify ownership of this target before starting a scan.",
  scan_in_progress: "You already have a scan running. Wait for it to finish.",
  monthly_limit_reached: "You have reached your monthly scan limit.",
};

const columns: TableColumn<ScanSummary>[] = [
  {
    key: "date",
    header: "Date",
    render: (scan) => (
      <Link to={`/scans/${scan.id}`}>
        {new Date(scan.created_at).toLocaleString("en-GB", { timeZone: "UTC" })}
      </Link>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (scan) => scanStatusBadge(scan.status),
  },
  {
    key: "score",
    header: "Score",
    render: (scan) => <ScanScore scan={scan} size="sm" />,
  },
];

export function TargetScans({ target }: { target: Target }) {
  const navigate = useNavigate();
  const { data: scans = [], error, isPending } = useTargetScans(target.id);
  const startScan = useStartScan(target.id);

  const startError = startScan.error
    ? (START_ERROR_MESSAGES[
        startScan.error instanceof ApiError ? startScan.error.code : ""
      ] ?? startScan.error.message)
    : null;

  return (
    <section className="flex flex-col gap-4" aria-labelledby="scans-heading">
      <div className="flex items-center justify-between gap-4">
        <h2 id="scans-heading" className="text-lg font-semibold">
          Scans
        </h2>
        <Button
          disabled={!target.verified}
          loading={startScan.isPending}
          onClick={() =>
            startScan.mutate(undefined, {
              onSuccess: (scan) => navigate(`/scans/${scan.id}`),
            })
          }
        >
          Start scan
        </Button>
      </div>
      {!target.verified && (
        <p className="text-content-muted">
          Verify ownership of this target to start a scan.
        </p>
      )}
      {startError && <Alert tone="danger">{startError}</Alert>}
      {error && <Alert tone="danger">Could not load scan history.</Alert>}
      {isPending && <Spinner />}
      {!isPending && !error && (
        <Table
          columns={columns}
          rows={scans}
          getRowKey={(scan) => scan.id}
          emptyMessage="No scans yet."
          caption="Scan history"
        />
      )}
    </section>
  );
}
