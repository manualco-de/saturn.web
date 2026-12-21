import {
  Alert,
  Button,
  buttonClasses,
  Skeleton,
  Table,
  type TableColumn,
} from "@saturn/ui";
import { Link, useNavigate } from "react-router-dom";
import { ApiError } from "../../api/errors";
import type { ScanSummary, Target } from "../../api/types";
import { formatDateTime } from "../../lib/formatDate";
import { useMe } from "../auth/hooks";
import {
  isScanActive,
  useScanQuota,
  useStartScan,
  useTargetScans,
} from "./hooks";
import { ScanQuota } from "./ScanQuota";
import { ScanScore } from "./ScanScore";
import { startScanBlock } from "./startScanBlock";
import { scanStatusBadge } from "./status";

const START_ERROR_MESSAGES: Record<string, string> = {
  email_not_verified: "Verify your email address before starting a scan.",
  target_not_verified:
    "We could not confirm ownership any more. Check the DNS record and verify again.",
  scan_in_progress: "You already have a scan running. Wait for it to finish.",
  monthly_limit_reached: "You have used all your free scans this month.",
  hostname_blocked: "This site cannot be scanned with Saturn.",
};

const columns: TableColumn<ScanSummary>[] = [
  {
    key: "date",
    header: "Date",
    render: (scan) => (
      <Link to={`/scans/${scan.id}`}>{formatDateTime(scan.created_at)}</Link>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (scan) => scanStatusBadge(scan.status),
  },
  {
    key: "score",
    header: "Result",
    render: (scan) => <ScanScore scan={scan} size="sm" />,
  },
];

export function TargetScans({ target }: { target: Target }) {
  const navigate = useNavigate();
  const { data: scans = [], error, isPending } = useTargetScans(target.id);
  const startScan = useStartScan(target.id);
  const { data: user } = useMe();
  const { data: quota } = useScanQuota();

  const runningScan = scans.find((scan) => isScanActive(scan.status));
  const blockReason = startScanBlock({ target, user, quota });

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
        <div className="flex items-center gap-4">
          {quota && <ScanQuota quota={quota} />}
          {runningScan ? (
            <Link to={`/scans/${runningScan.id}`} className={buttonClasses({})}>
              View running scan
            </Link>
          ) : (
            <Button
              disabled={blockReason !== null}
              loading={startScan.isPending}
              onClick={() =>
                startScan.mutate(undefined, {
                  onSuccess: (scan) => navigate(`/scans/${scan.id}`),
                })
              }
            >
              Start scan
            </Button>
          )}
        </div>
      </div>
      {blockReason && !runningScan && (
        <p className="text-content-muted">{blockReason}</p>
      )}
      {startError && <Alert tone="danger">{startError}</Alert>}
      {error && <Alert tone="danger">Could not load scan history.</Alert>}
      {isPending && <Skeleton lines={3} />}
      {!isPending && !error && (
        <Table
          columns={columns}
          rows={scans}
          getRowKey={(scan) => scan.id}
          emptyMessage="No scans yet. Your first one takes a minute or two."
          caption="Scan history"
        />
      )}
    </section>
  );
}
