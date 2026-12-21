import { Alert, Badge, PageHeader, Spinner } from "@saturn/ui";
import { Link, useParams } from "react-router-dom";
import { ApiError } from "../../api/errors";
import { TargetScans } from "../scans/TargetScans";
import { DeleteTargetButton } from "./DeleteTargetButton";
import { useTarget } from "./hooks";
import { VerificationSteps } from "./VerificationSteps";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { timeZone: "UTC" });

export function TargetPage() {
  const { id = "" } = useParams();
  const { data: target, error, isPending } = useTarget(id);

  if (isPending) {
    return (
      <div>
        <Spinner />
      </div>
    );
  }

  if (error || !target) {
    const notFound =
      error instanceof ApiError && error.code === "target_not_found";
    return (
      <div className="flex flex-col gap-4">
        <Alert tone="danger" title={notFound ? "Target not found" : undefined}>
          {notFound ? (
            <Link to="/targets">Back to targets</Link>
          ) : (
            "Could not load this target."
          )}
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={target.hostname}
        actions={
          target.verified ? (
            <Badge tone="success">Verified</Badge>
          ) : (
            <Badge tone="warning">Not verified</Badge>
          )
        }
      />
      {target.verified && target.verified_at ? (
        <Alert tone="success">
          Ownership verified on {formatDate(target.verified_at)}.
        </Alert>
      ) : (
        <VerificationSteps target={target} />
      )}
      <TargetScans target={target} />
      <DeleteTargetButton id={target.id} />
    </div>
  );
}
