import { ScoreBadge } from "@saturn/ui";
import type { ScanSummary } from "../../api/types";

type Props = {
  scan: Pick<ScanSummary, "grade" | "score">;
};

export function ScanScore({ scan }: Props) {
  const { grade, score } = scan;
  if (grade === null || score === null) return null;
  return <ScoreBadge grade={grade} score={score} />;
}
