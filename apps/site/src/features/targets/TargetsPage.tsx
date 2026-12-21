import {
  Alert,
  Badge,
  Button,
  buttonClasses,
  Card,
  EmptyState,
  PageHeader,
  Skeleton,
  Steps,
  Table,
  type TableColumn,
} from "@saturn/ui";
import { GlobeIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import type { Target } from "../../api/types";
import { formatDate } from "../../lib/formatDate";
import { ScanScore } from "../scans/ScanScore";
import { scanStatusBadge } from "../scans/status";
import { useTargets } from "./hooks";

const NOT_SCANNED = "Not scanned yet";

const FIRST_SITE_STEPS = [
  { title: "Add your site" },
  { title: "Prove you own it with a DNS record" },
  { title: "Scan and get fix prompts" },
];

const latestScanCell = ({ latest_scan }: Target) => {
  if (!latest_scan) return NOT_SCANNED;
  if (latest_scan.status === "completed")
    return <ScanScore scan={latest_scan} />;
  return scanStatusBadge(latest_scan.status);
};

const lastScannedCell = ({ latest_scan }: Target) =>
  latest_scan?.finished_at ? formatDate(latest_scan.finished_at) : "-";

const columns: TableColumn<Target>[] = [
  {
    key: "site",
    header: "Site",
    render: (target) => (
      <Link to={`/targets/${target.id}`} className="font-mono">
        {target.hostname}
      </Link>
    ),
  },
  {
    key: "ownership",
    header: "Ownership",
    render: (target) =>
      target.verified ? (
        <Badge tone="success">Verified</Badge>
      ) : (
        <Badge tone="warning">Not verified</Badge>
      ),
  },
  { key: "latest-scan", header: "Latest scan", render: latestScanCell },
  { key: "last-scanned", header: "Last scanned", render: lastScannedCell },
  {
    key: "added",
    header: "Added",
    render: (target) => formatDate(target.created_at),
  },
];

const addSiteLink = (
  <Link to="/targets/new" className={buttonClasses()}>
    Add site
  </Link>
);

export function TargetsPage() {
  const { data: targets = [], error, isPending, refetch } = useTargets();

  return (
    <div>
      <title>Your sites · Saturn</title>
      <PageHeader title="Your sites" actions={addSiteLink} />
      {isPending && <Skeleton lines={4} />}
      {error && (
        <Alert
          tone="danger"
          actions={
            <Button variant="secondary" onClick={() => void refetch()}>
              Try again
            </Button>
          }
        >
          Could not load your sites.
        </Alert>
      )}
      {!isPending && !error && targets.length === 0 && (
        <Card>
          <EmptyState
            icon={GlobeIcon}
            title="Add your first site"
            description="Saturn checks what your site shows the internet and tells you what to fix."
            actions={addSiteLink}
          >
            <Steps items={FIRST_SITE_STEPS} />
          </EmptyState>
        </Card>
      )}
      {targets.length > 0 && (
        <Card className="p-0">
          <Table
            columns={columns}
            rows={targets}
            getRowKey={(target) => target.id}
            emptyMessage=""
            caption="Your sites"
          />
        </Card>
      )}
    </div>
  );
}
