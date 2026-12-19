import { Badge, type BadgeProps } from "@saturn/ui";
import type { ScanSummary } from "../../api/types";

const STATUS_BADGES: Record<
  ScanSummary["status"],
  { tone: BadgeProps["tone"]; label: string }
> = {
  queued: { tone: "neutral", label: "Queued" },
  running: { tone: "info", label: "Running" },
  completed: { tone: "success", label: "Completed" },
  failed: { tone: "danger", label: "Failed" },
};

export const scanStatusBadge = (status: ScanSummary["status"]) => (
  <Badge tone={STATUS_BADGES[status].tone}>{STATUS_BADGES[status].label}</Badge>
);
