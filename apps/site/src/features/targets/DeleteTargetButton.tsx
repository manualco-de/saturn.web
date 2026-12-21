import { Alert, Button, Dialog } from "@saturn/ui";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDeleteTarget } from "./hooks";

export function DeleteTargetButton({
  id,
  hostname,
}: {
  id: string;
  hostname: string;
}) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const deleteTarget = useDeleteTarget(id);

  const close = () => {
    setOpen(false);
    deleteTarget.reset();
  };

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Delete site
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title={`Delete ${hostname}?`}
        actions={
          <>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button
              variant="danger"
              loading={deleteTarget.isPending}
              onClick={() =>
                deleteTarget.mutate(undefined, {
                  onSuccess: () => navigate("/targets"),
                })
              }
            >
              Delete site
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-3">
          <p>
            This removes the site and all its scans and reports. It cannot be
            undone.
          </p>
          {deleteTarget.error && (
            <Alert tone="danger">{deleteTarget.error.message}</Alert>
          )}
        </div>
      </Dialog>
    </>
  );
}
