import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import type { Severity } from "../../types";

export type SeverityTagProps = HTMLAttributes<HTMLSpanElement> & {
  severity: Severity;
};

const severityStyles: Record<Severity, { label: string; swatch: string }> = {
  critical: { label: "Critical", swatch: "bg-severity-critical" },
  high: { label: "High", swatch: "bg-severity-high" },
  medium: { label: "Medium", swatch: "bg-severity-medium" },
  low: { label: "Low", swatch: "bg-severity-low" },
  info: { label: "Info", swatch: "bg-severity-info" },
};

export function SeverityTag({
  severity,
  className,
  ...nativeProps
}: SeverityTagProps) {
  const { label, swatch } = severityStyles[severity];
  return (
    <span
      {...nativeProps}
      className={cn(
        "inline-flex h-5 items-center gap-1.5 rounded-md bg-surface-strong px-2 text-xs font-medium text-content",
        className,
      )}
    >
      <span aria-hidden className={cn("size-2", swatch)} />
      {label}
    </span>
  );
}
