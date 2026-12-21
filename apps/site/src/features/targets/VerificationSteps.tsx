import { CheckCircleIcon } from "@phosphor-icons/react";
import { Alert, Button, Card, DefinitionList, Steps } from "@saturn/ui";
import { ApiError } from "../../api/errors";
import type { Target } from "../../api/types";
import { formatDate } from "../../lib/formatDate";
import { useVerifyTarget } from "./hooks";

function VerifiedOwnership({ verifiedAt }: { verifiedAt: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="flex items-center gap-2 font-semibold text-success">
        <CheckCircleIcon size={20} weight="fill" aria-hidden />
        Ownership verified on {formatDate(verifiedAt)}.
      </p>
      <p className="text-sm text-content-muted">
        Keep the DNS record in place. We check it again before scans.
      </p>
    </div>
  );
}

function VerificationResult({
  error,
  recordName,
}: {
  error: Error;
  recordName: string;
}) {
  if (error instanceof ApiError && error.code === "verification_failed") {
    return (
      <Alert tone="warning" title="We could not find the record yet.">
        <p>
          We looked for <span className="font-mono">{recordName}</span>. If you
          just added it, wait a few minutes and check again.
        </p>
      </Alert>
    );
  }
  return <Alert tone="danger">{error.message}</Alert>;
}

function UnverifiedOwnership({ target }: { target: Target }) {
  const verify = useVerifyTarget(target.id);
  const { record_type, record_name, record_value } = target.verification;

  return (
    <div className="flex flex-col gap-4">
      <Steps
        items={[
          { title: "Open the DNS settings where your domain is managed." },
          {
            title: "Add this record.",
            content: (
              <DefinitionList
                className="mt-2"
                items={[
                  {
                    term: "Type",
                    value: record_type,
                    mono: true,
                    copyable: true,
                  },
                  {
                    term: "Name",
                    value: record_name,
                    mono: true,
                    copyable: true,
                  },
                  {
                    term: "Value",
                    value: record_value,
                    mono: true,
                    copyable: true,
                  },
                ]}
              />
            ),
          },
          {
            title:
              "Come back and check. DNS changes can take from a minute to a few hours.",
          },
        ]}
      />
      {verify.error && (
        <VerificationResult error={verify.error} recordName={record_name} />
      )}
      <div>
        <Button
          variant="primary"
          loading={verify.isPending}
          onClick={() => verify.mutate()}
        >
          Check now
        </Button>
      </div>
    </div>
  );
}

export function VerificationSteps({ target }: { target: Target }) {
  const verified = target.verified && target.verified_at;

  return (
    <Card>
      <section
        className="flex flex-col gap-4"
        aria-labelledby="ownership-heading"
      >
        <h2 id="ownership-heading" className="text-lg font-semibold">
          {verified ? "Ownership" : "Prove you own this site"}
        </h2>
        {target.verified_at && target.verified ? (
          <VerifiedOwnership verifiedAt={target.verified_at} />
        ) : (
          <UnverifiedOwnership target={target} />
        )}
      </section>
    </Card>
  );
}
