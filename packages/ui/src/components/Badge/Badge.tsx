import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type BadgeTone = "neutral" | "info" | "success" | "warning" | "danger";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone: BadgeTone;
};

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border-border text-content-muted",
  info: "border-info text-info",
  success: "border-success text-success",
  warning: "border-warning text-warning",
  danger: "border-danger text-danger",
};

export function Badge({
  tone,
  children,
  className,
  ...nativeProps
}: BadgeProps) {
  return (
    <span
      {...nativeProps}
      className={cn(
        "inline-flex items-center rounded-full border bg-canvas px-2 py-0.5 text-xs font-medium",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
