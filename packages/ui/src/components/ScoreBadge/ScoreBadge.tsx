import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { gradeLabel } from "../../lib/gradeLabel";
import type { Grade } from "../../types";

export type ScoreBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  grade: Grade;
  score: number;
};

const gradeClasses: Record<Grade, string> = {
  A: "text-grade-a",
  B: "text-grade-b",
  C: "text-grade-c",
  D: "text-grade-d",
  E: "text-grade-e",
  F: "text-grade-f",
};

export function ScoreBadge({
  grade,
  score,
  className,
  ...nativeProps
}: ScoreBadgeProps) {
  return (
    <span
      role="img"
      aria-label={gradeLabel(grade, score)}
      {...nativeProps}
      className={cn(
        "inline-flex h-5 items-center gap-1 rounded-md bg-surface-strong px-2 text-xs",
        gradeClasses[grade],
        className,
      )}
    >
      <span aria-hidden="true" className="font-semibold">
        {grade}
      </span>
      <span aria-hidden="true" className="font-mono">
        {score}
      </span>
    </span>
  );
}
