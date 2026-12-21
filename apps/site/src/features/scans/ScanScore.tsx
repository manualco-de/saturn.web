import { ScoreBadge, type ScoreBadgeSize } from "@saturn/ui";
import type { ScanSummary } from "../../api/types";

type Props = {
  scan: Pick<ScanSummary, "grade" | "score">;
  size?: ScoreBadgeSize;
};

export function ScanScore({ scan, size }: Props) {
  const { grade, score } = scan;
  if (grade === null || score === null) return null;
  return <ScoreBadge grade={grade} score={score} size={size} />;
}
