import type { ScanQuota as ScanQuotaData } from "../../api/types";
import { formatResetDate } from "./formatResetDate";

export function ScanQuota({ quota }: { quota: ScanQuotaData }) {
  if (quota.limit === null) return null;
  return (
    <p className="text-sm">
      {quota.remaining} of {quota.limit} free scans left this month
      <span className="block text-content-muted">
        Resets {formatResetDate(quota.resets_at)}
      </span>
    </p>
  );
}
