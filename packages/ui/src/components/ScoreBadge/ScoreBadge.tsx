import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { gradeLabel } from "../../lib/gradeLabel";
import type { Grade } from "../../types";

export type ScoreBadgeSize = "sm" | "lg";

export type ScoreBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  grade: Grade;
  score: number;
  size?: ScoreBadgeSize;
};

const gradeClasses: Record<Grade, string> = {
  A: "border-grade-a text-grade-a",
  B: "border-grade-b text-grade-b",
  C: "border-grade-c text-grade-c",
  D: "border-grade-d text-grade-d",
  E: "border-grade-e text-grade-e",
  F: "border-grade-f text-grade-f",
};

const sizeClasses: Record<ScoreBadgeSize, string> = {
  sm: "gap-1 px-2 py-0.5 text-sm",
  lg: "gap-2 px-4 py-2 text-2xl",
};

export function ScoreBadge({
  grade,
  score,
  size = "sm",
  className,
  ...nativeProps
}: ScoreBadgeProps) {
  return (
    <span
      role="img"
      aria-label={gradeLabel(grade, score)}
      {...nativeProps}
      className={cn(
        "inline-flex items-baseline rounded-md border-2 bg-canvas font-bold",
        gradeClasses[grade],
        sizeClasses[size],
        className,
      )}
    >
      <span aria-hidden="true">{grade}</span>
      <span aria-hidden="true" className="font-medium">
        {score}
      </span>
    </span>
  );
}
