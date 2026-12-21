import type { DetailsHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import type { Severity, Tone } from "../../types";

export type DisclosureEdge = Severity | Tone;

export type DisclosureProps = Omit<
  DetailsHTMLAttributes<HTMLDetailsElement>,
  "open"
> & {
  summary: ReactNode;
  defaultOpen?: boolean;
  edge?: DisclosureEdge;
};

// "info" exists as both a severity and a tone; both use the tone colour.
const edgeClasses: Record<DisclosureEdge, string> = {
  critical: "border-l-severity-critical",
  high: "border-l-severity-high",
  medium: "border-l-severity-medium",
  low: "border-l-severity-low",
  info: "border-l-info",
  success: "border-l-success",
  warning: "border-l-warning",
  danger: "border-l-danger",
};

export function Disclosure({
  summary,
  defaultOpen,
  edge,
  children,
  className,
  ...nativeProps
}: DisclosureProps) {
  return (
    <details
      {...nativeProps}
      open={defaultOpen}
      className={cn(
        "rounded-lg border border-border bg-surface text-content",
        edge && ["border-l-3", edgeClasses[edge]],
        className,
      )}
    >
      <summary className="cursor-pointer p-4 font-semibold focus-visible:outline-2 focus-visible:outline-focus-ring">
        {summary}
      </summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  );
}
