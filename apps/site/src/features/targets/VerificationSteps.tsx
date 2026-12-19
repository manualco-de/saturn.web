import { Alert, Button, CodeBlock } from "@saturn/ui";
import type { Target } from "../../api/types";
import { useVerifyTarget } from "./hooks";

export function VerificationSteps({ target }: { target: Target }) {
  const verify = useVerifyTarget(target.id);
  const { record_type, record_name, record_value } = target.verification;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Verify ownership</h2>
      <ol className="list-decimal pl-6 flex flex-col gap-1">
        <li>Sign in to the service that hosts the DNS for your domain.</li>
        <li>Add a new record with the type, name and value below.</li>
        <li>Wait for the record to appear, then check verification.</li>
      </ol>
      <CodeBlock label="Record type" value={record_type} />
      <CodeBlock label="Record name" value={record_name} />
      <CodeBlock label="Record value" value={record_value} wrap />
      {verify.error && <Alert tone="danger">{verify.error.message}</Alert>}
      <div>
        <Button
          variant="primary"
          loading={verify.isPending}
          onClick={() => verify.mutate()}
        >
          Check verification
        </Button>
      </div>
    </section>
  );
}
