import { Badge, ScoreBadge, type ScoreBadgeSize } from "@saturn/ui";
import type { ScanSummary } from "../../api/types";

type Props = {
  scan: Pick<ScanSummary, "grade" | "score">;
  size?: ScoreBadgeSize;
};

// The API can return grade E, which the design system has no colour for.
export function ScanScore({ scan, size }: Props) {
  const { grade, score } = scan;
  if (grade === null || score === null) return null;
  if (grade === "E") return <Badge tone="warning">{`E ${score}`}</Badge>;
  return <ScoreBadge grade={grade} score={score} size={size} />;
}
