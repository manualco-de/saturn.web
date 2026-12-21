import { cn } from "../../lib/cn";

export type SpinnerSize = "sm" | "md" | "lg";

export type SpinnerProps = {
  size?: SpinnerSize;
  label?: string;
  className?: string;
};

const sizeClasses: Record<SpinnerSize, { ring: string; dot: string }> = {
  sm: { ring: "size-4", dot: "size-1" },
  md: { ring: "size-6", dot: "size-1.5" },
  lg: { ring: "size-10", dot: "size-2" },
};

export function Spinner({
  size = "md",
  label = "Loading",
  className,
}: SpinnerProps) {
  const { ring, dot } = sizeClasses[size];
  return (
    <span role="status" className={cn("inline-flex", className)}>
      <span aria-hidden="true" className={cn("relative", ring)}>
        <span className="absolute inset-0 rounded-full border-2 border-current opacity-25" />
        <span className="absolute inset-0 motion-safe:animate-spin">
          <span
            className={cn(
              "absolute left-1/2 top-0 -translate-x-1/2 rounded-full bg-current",
              dot,
            )}
          />
        </span>
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
