import { useEffect, useState, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { gradeLabel } from "../../lib/gradeLabel";
import type { Grade } from "../../types";

export type ScoreRingProps = HTMLAttributes<HTMLDivElement> & {
  grade: Grade;
  score: number;
};

const MIN_SCORE = 0;
const MAX_SCORE = 100;

const gradeClasses: Record<Grade, string> = {
  A: "text-grade-a",
  B: "text-grade-b",
  C: "text-grade-c",
  D: "text-grade-d",
  E: "text-grade-e",
  F: "text-grade-f",
};

export function ScoreRing({
  grade,
  score,
  className,
  ...nativeProps
}: ScoreRingProps) {
  const clampedScore = Math.min(MAX_SCORE, Math.max(MIN_SCORE, score));
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      role="img"
      aria-label={gradeLabel(grade, clampedScore)}
      {...nativeProps}
      className={cn(
        "relative inline-flex size-40 items-center justify-center",
        gradeClasses[grade],
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="absolute inset-0 -rotate-90"
        fill="none"
        strokeWidth="5"
      >
        <circle cx="50" cy="50" r="44" className="stroke-surface-strong" />
        <circle
          cx="50"
          cy="50"
          r="44"
          pathLength={MAX_SCORE}
          strokeDasharray={MAX_SCORE}
          strokeDashoffset={drawn ? MAX_SCORE - clampedScore : MAX_SCORE}
          strokeLinecap="round"
          className="stroke-current motion-safe:transition-all motion-safe:duration-700"
        />
      </svg>
      <div
        aria-hidden="true"
        className="relative flex flex-col items-center leading-none"
      >
        <span className="text-5xl font-semibold">{grade}</span>
        <span className="mt-1 font-mono text-sm text-content-muted">
          {clampedScore} / {MAX_SCORE}
        </span>
      </div>
    </div>
  );
}
