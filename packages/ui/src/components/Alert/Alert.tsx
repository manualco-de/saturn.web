import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  tone: AlertTone;
  title?: string;
};

const toneStyles: Record<
  AlertTone,
  { icon: Icon; classes: string; role: "alert" | "status" }
> = {
  info: { icon: InfoIcon, classes: "border-info text-info", role: "status" },
  success: {
    icon: CheckCircleIcon,
    classes: "border-success text-success",
    role: "status",
  },
  warning: {
    icon: WarningIcon,
    classes: "border-warning text-warning",
    role: "alert",
  },
  danger: {
    icon: WarningCircleIcon,
    classes: "border-danger text-danger",
    role: "alert",
  },
};

export function Alert({
  tone,
  title,
  children,
  className,
  ...nativeProps
}: AlertProps) {
  const { icon: ToneIcon, classes, role } = toneStyles[tone];
  return (
    <div
      {...nativeProps}
      role={role}
      className={cn(
        "flex gap-3 rounded-md border bg-canvas p-3",
        classes,
        className,
      )}
    >
      <ToneIcon size={20} weight="fill" aria-hidden className="shrink-0" />
      <div className="flex flex-col gap-1">
        {title && <p className="text-sm font-semibold">{title}</p>}
        <div className="text-sm text-content">{children}</div>
      </div>
    </div>
  );
}
