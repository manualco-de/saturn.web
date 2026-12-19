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
      <main className="mx-auto max-w-4xl p-6">
        <Spinner />
      </main>
    );
  }

  if (error || !target) {
    const notFound =
      error instanceof ApiError && error.code === "target_not_found";
    return (
      <main className="mx-auto flex max-w-4xl flex-col gap-4 p-6">
        <Alert tone="danger" title={notFound ? "Target not found" : undefined}>
          {notFound ? (
            <Link to="/targets">Back to targets</Link>
          ) : (
            "Could not load this target."
          )}
        </Alert>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 p-6">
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
    </main>
  );
}
