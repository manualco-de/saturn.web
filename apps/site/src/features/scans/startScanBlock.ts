import type { ScanQuota, Target, User } from "../../api/types";
import { formatResetDate } from "./formatResetDate";

type Inputs = {
  target: Target;
  user: User | null | undefined;
  quota: ScanQuota | undefined;
};

/** Why a scan cannot be started now, or null when it can. */
export const startScanBlock = ({ target, user, quota }: Inputs) => {
  if (!target.verified) return "Verify ownership to start a scan.";
  if (user && !user.is_email_verified) {
    return "Verify your email to start a scan.";
  }
  if (quota && quota.limit !== null && quota.remaining === 0) {
    return `You have used all ${quota.limit} free scans this month. Scans reset on ${formatResetDate(quota.resets_at)}.`;
  }
  return null;
};
