import { cn } from "../../lib/cn";

export type SkeletonProps = {
  lines?: number;
  className?: string;
};

export function Skeleton({ lines = 1, className }: SkeletonProps) {
  return (
    <div aria-hidden className={cn("flex flex-col gap-2", className)}>
      {Array.from({ length: lines }, (_, index) => (
        <div
          key={index}
          className="h-4 rounded-sm bg-surface-subtle motion-safe:animate-pulse"
        />
      ))}
    </div>
  );
}
