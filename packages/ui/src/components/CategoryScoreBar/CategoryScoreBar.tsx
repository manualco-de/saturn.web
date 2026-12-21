import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type CategoryScoreBarProps = HTMLAttributes<HTMLDivElement> & {
  label: string;
  score: number;
};

const MIN_SCORE = 0;
const MAX_SCORE = 100;

export function CategoryScoreBar({
  label,
  score,
  className,
  ...nativeProps
}: CategoryScoreBarProps) {
  const clampedScore = Math.min(MAX_SCORE, Math.max(MIN_SCORE, score));
  return (
    <div {...nativeProps} className={cn("flex flex-col gap-1", className)}>
      <div className="flex justify-between text-sm text-content">
        <span>{label}</span>
        <span className="font-mono text-content-muted">{clampedScore}</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={MIN_SCORE}
        aria-valuemax={MAX_SCORE}
        aria-valuenow={clampedScore}
        className="h-1 overflow-hidden rounded-sm bg-surface-strong"
      >
        <div
          className="h-full rounded-sm bg-primary"
          style={{ width: `${clampedScore}%` }}
        />
      </div>
    </div>
  );
}
