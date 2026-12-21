import {
  Alert,
  Badge,
  Breadcrumbs,
  Button,
  PageHeader,
  Skeleton,
} from "@saturn/ui";
import { Link, useParams } from "react-router-dom";
import { ApiError } from "../../api/errors";
import { NotFoundContent } from "../../layout/NotFoundContent";
import { TargetScans } from "../scans/TargetScans";
import { DeleteTargetButton } from "./DeleteTargetButton";
import { useTarget } from "./hooks";
import { VerificationSteps } from "./VerificationSteps";

export function TargetPage() {
  const { id = "" } = useParams();
  const { data: target, error, isPending, refetch } = useTarget(id);

  if (isPending) return <Skeleton lines={4} />;

  if (error || !target) {
    if (error instanceof ApiError && error.code === "target_not_found") {
      return <NotFoundContent />;
    }
    return (
      <Alert
        tone="danger"
        actions={
          <Button variant="secondary" onClick={() => void refetch()}>
            Try again
          </Button>
        }
      >
        Could not load this site.
      </Alert>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <title>{`${target.hostname} · Saturn`}</title>
      <PageHeader
        mono
        title={target.hostname}
        breadcrumbs={
          <Breadcrumbs
            items={[<Link to="/targets">Sites</Link>, target.hostname]}
          />
        }
        actions={
          <>
            {target.verified ? (
              <Badge tone="success">Verified</Badge>
            ) : (
              <Badge tone="warning">Not verified</Badge>
            )}
            <DeleteTargetButton id={target.id} hostname={target.hostname} />
          </>
        }
      />
      <VerificationSteps target={target} />
      <TargetScans target={target} />
    </div>
  );
}
