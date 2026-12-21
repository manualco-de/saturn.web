import {
  Alert,
  Breadcrumbs,
  Button,
  buttonClasses,
  Card,
  Checkbox,
  TextField,
} from "@saturn/ui";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiError } from "../../api/errors";
import { useCreateTarget } from "./hooks";

const AUTHORITY_REQUIRED = "Confirm you are authorised to add this site.";

const hostnameErrorMessage = (error: Error | null) => {
  if (!(error instanceof ApiError)) return undefined;
  switch (error.code) {
    case "invalid_hostname":
      return error.fields?.hostname ?? error.message;
    case "target_exists":
      return "You have already added this site.";
    case "hostname_blocked":
      return "This site cannot be scanned with Saturn.";
    default:
      return undefined;
  }
};

export function AddTargetPage() {
  const [hostname, setHostname] = useState("");
  const [authorityConfirmed, setAuthorityConfirmed] = useState(false);
  const [authorityError, setAuthorityError] = useState<string>();
  const navigate = useNavigate();
  const createTarget = useCreateTarget();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!authorityConfirmed) {
      setAuthorityError(AUTHORITY_REQUIRED);
      return;
    }
    setAuthorityError(undefined);
    createTarget.mutate(hostname, {
      onSuccess: (target) => navigate(`/targets/${target.id}`),
    });
  };

  const error = createTarget.error;
  const hostnameError = hostnameErrorMessage(error);
  const showGeneralError = error && !hostnameError;

  return (
    <div className="flex flex-col gap-4">
      <title>Add site · Saturn</title>
      <Breadcrumbs items={[<Link to="/targets">Sites</Link>, "Add site"]} />
      <div className="max-w-xl">
        <Card>
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <h1 className="text-xl font-semibold">Add site</h1>
            {showGeneralError && <Alert tone="danger">{error.message}</Alert>}
            <TextField
              label="Hostname"
              hint="For example www.example.com. No https:// and no path."
              className="font-mono"
              value={hostname}
              error={hostnameError}
              disabled={createTarget.isPending}
              onChange={(event) => setHostname(event.target.value)}
            />
            <Checkbox
              label="I own this site or have the owner's written permission to test it."
              checked={authorityConfirmed}
              error={authorityError}
              disabled={createTarget.isPending}
              onChange={(event) => setAuthorityConfirmed(event.target.checked)}
            />
            <p className="text-sm text-content-muted">
              You will prove ownership with a DNS record in the next step.
            </p>
            <div className="flex gap-3">
              <Button
                type="submit"
                variant="primary"
                loading={createTarget.isPending}
              >
                Add site
              </Button>
              <Link
                to="/targets"
                className={buttonClasses({ variant: "secondary" })}
              >
                Cancel
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
