import { Alert, Button, Card, TextField } from "@saturn/ui";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError } from "../../api/errors";
import { useCreateTarget } from "./hooks";

export function AddTargetPage() {
  const [hostname, setHostname] = useState("");
  const navigate = useNavigate();
  const createTarget = useCreateTarget();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    createTarget.mutate(hostname, {
      onSuccess: (target) => navigate(`/targets/${target.id}`),
    });
  };

  const error = createTarget.error;
  const fieldError =
    error instanceof ApiError &&
    (error.code === "invalid_hostname" || error.code === "target_exists")
      ? (error.fields?.hostname ?? error.message)
      : undefined;
  const showGeneralError = error && !fieldError;

  return (
    <main className="mx-auto max-w-md p-6">
      <Card>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <h1 className="text-xl font-semibold">Add target</h1>
          {showGeneralError && <Alert tone="danger">{error.message}</Alert>}
          <TextField
            label="Hostname"
            hint="A hostname such as www.example.com"
            value={hostname}
            error={fieldError}
            onChange={(event) => setHostname(event.target.value)}
          />
          <Button
            type="submit"
            variant="primary"
            loading={createTarget.isPending}
          >
            Add target
          </Button>
        </form>
      </Card>
    </main>
  );
}
