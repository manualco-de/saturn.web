import { Alert, Button } from "@saturn/ui";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDeleteTarget } from "./hooks";

export function DeleteTargetButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const navigate = useNavigate();
  const deleteTarget = useDeleteTarget(id);

  return (
    <div className="flex flex-col gap-2">
      {deleteTarget.error && (
        <Alert tone="danger">{deleteTarget.error.message}</Alert>
      )}
      {confirming ? (
        <Button
          variant="danger"
          loading={deleteTarget.isPending}
          onClick={() =>
            deleteTarget.mutate(undefined, {
              onSuccess: () => navigate("/targets"),
            })
          }
        >
          Confirm delete
        </Button>
      ) : (
        <Button variant="secondary" onClick={() => setConfirming(true)}>
          Delete target
        </Button>
      )}
    </div>
  );
}
