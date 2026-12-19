import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import type { Severity } from "../../types";

export type SeverityTagProps = HTMLAttributes<HTMLSpanElement> & {
  severity: Severity;
};

const severityStyles: Record<Severity, { label: string; classes: string }> = {
  critical: {
    label: "Critical",
    classes: "border-severity-critical text-severity-critical",
  },
  high: { label: "High", classes: "border-severity-high text-severity-high" },
  medium: {
    label: "Medium",
    classes: "border-severity-medium text-severity-medium",
  },
  low: { label: "Low", classes: "border-severity-low text-severity-low" },
  info: { label: "Info", classes: "border-severity-info text-severity-info" },
};

export function SeverityTag({
  severity,
  className,
  ...nativeProps
}: SeverityTagProps) {
  const { label, classes } = severityStyles[severity];
  return (
    <span
      {...nativeProps}
      className={cn(
        "inline-flex items-center rounded-sm border bg-canvas px-2 py-0.5 text-xs font-semibold uppercase",
        classes,
        className,
      )}
    >
      {label}
    </span>
  );
}
