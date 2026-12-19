import {
  Alert,
  Badge,
  PageHeader,
  SeverityTag,
  Spinner,
  Switch,
  Table,
  type BadgeTone,
  type TableColumn,
} from "@saturn/ui";
import type { CheckItem } from "../../api/types";
import { useAdminChecks, useUpdateCheck } from "./hooks";

const statusTones: Record<CheckItem["status"], BadgeTone> = {
  enabled: "success",
  disabled: "neutral",
  draft: "warning",
};

const countByStatus = (checks: CheckItem[], status: CheckItem["status"]) =>
  checks.filter((check) => check.status === status).length;

export function ChecklistPage() {
  const { data: checks = [], error, isPending } = useAdminChecks();
  const updateCheck = useUpdateCheck();

  const failedCheck = updateCheck.isError
    ? checks.find((check) => check.key === updateCheck.variables.key)
    : undefined;

  const columns: TableColumn<CheckItem>[] = [
    {
      key: "title",
      header: "Check",
      render: (check) => (
        <>
          <div>{check.title}</div>
          <div className="text-content-muted">{check.key}</div>
        </>
      ),
    },
    { key: "category", header: "Category", render: (check) => check.category },
    { key: "tier", header: "Tier", render: (check) => check.tier },
    {
      key: "severity",
      header: "Severity",
      render: (check) => <SeverityTag severity={check.severity} />,
    },
    {
      key: "status",
      header: "Status",
      render: (check) => (
        <Badge tone={statusTones[check.status]}>{check.status}</Badge>
      ),
    },
    {
      key: "enabled",
      header: "Enabled",
      render: (check) => (
        <Switch
          label={check.title}
          hideLabel
          checked={check.status === "enabled"}
          onCheckedChange={(enabled) =>
            updateCheck.mutate({
              key: check.key,
              update: { status: enabled ? "enabled" : "disabled" },
            })
          }
        />
      ),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl p-6">
      <PageHeader
        title="Checklist"
        description={`${countByStatus(checks, "enabled")} enabled, ${countByStatus(checks, "disabled")} disabled, ${countByStatus(checks, "draft")} draft`}
      />
      {error && <Alert tone="danger">Could not load the checklist.</Alert>}
      {updateCheck.isError && (
        <Alert tone="danger">
          Could not update {failedCheck?.title ?? updateCheck.variables.key}.
        </Alert>
      )}
      {isPending && <Spinner />}
      {checks.length > 0 && (
        <Table
          columns={columns}
          rows={checks}
          getRowKey={(check) => check.key}
          emptyMessage=""
          caption="Checklist"
        />
      )}
    </main>
  );
}
