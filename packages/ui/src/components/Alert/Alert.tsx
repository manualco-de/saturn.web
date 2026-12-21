import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  tone: AlertTone;
  title?: string;
  actions?: ReactNode;
};

const toneStyles: Record<
  AlertTone,
  { icon: Icon; classes: string; role: "alert" | "status" }
> = {
  info: {
    icon: InfoIcon,
    classes: "border-info bg-info-subtle text-info",
    role: "status",
  },
  success: {
    icon: CheckCircleIcon,
    classes: "border-success bg-success-subtle text-success",
    role: "status",
  },
  warning: {
    icon: WarningIcon,
    classes: "border-warning bg-warning-subtle text-warning",
    role: "alert",
  },
  danger: {
    icon: WarningCircleIcon,
    classes: "border-danger bg-danger-subtle text-danger",
    role: "alert",
  },
};

export function Alert({
  tone,
  title,
  actions,
  children,
  className,
  ...nativeProps
}: AlertProps) {
  const { icon: ToneIcon, classes, role } = toneStyles[tone];
  return (
    <div
      {...nativeProps}
      role={role}
      className={cn("flex gap-3 rounded-md border-l-3 p-3", classes, className)}
    >
      <ToneIcon size={20} weight="fill" aria-hidden className="shrink-0" />
      <div className="flex flex-1 flex-col gap-1">
        {title && <p className="text-sm font-semibold">{title}</p>}
        <div className="text-sm text-content">{children}</div>
      </div>
      {actions && <div className="flex shrink-0 items-center">{actions}</div>}
    </div>
  );
}
