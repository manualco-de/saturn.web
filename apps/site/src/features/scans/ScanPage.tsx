import { Alert, PageHeader, Spinner } from "@saturn/ui";
import { Link, useParams } from "react-router-dom";
import { ApiError } from "../../api/errors";
import { isScanActive, useScan } from "./hooks";
import { ScanReport } from "./components/ScanReport";
import { ScanScore } from "./ScanScore";

export function ScanPage() {
  const { id = "" } = useParams();
  const { data: scan, error, isPending } = useScan(id);

  if (isPending) {
    return (
      <div>
        <Spinner />
      </div>
    );
  }

  if (error || !scan) {
    const notFound =
      error instanceof ApiError && error.code === "scan_not_found";
    return (
      <div className="flex flex-col gap-4">
        <Alert tone="danger" title={notFound ? "Scan not found" : undefined}>
          {notFound ? (
            <Link to="/targets">Back to targets</Link>
          ) : (
            "Could not load this scan."
          )}
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={scan.hostname} />
      {isScanActive(scan.status) && (
        <div className="flex items-center gap-3">
          <Spinner />
          <p>Scanning {scan.hostname}. This usually takes a minute or two.</p>
        </div>
      )}
      {scan.status === "failed" && (
        <Alert tone="danger" title="Scan failed">
          {scan.error}
        </Alert>
      )}
      {scan.status === "completed" &&
        (scan.report ? (
          <ScanReport report={scan.report} />
        ) : (
          <ScanScore scan={scan} size="lg" />
        ))}
    </div>
  );
}
