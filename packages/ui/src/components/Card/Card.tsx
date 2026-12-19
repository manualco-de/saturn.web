import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  title?: string;
  actions?: ReactNode;
  footer?: ReactNode;
};

export function Card({
  title,
  actions,
  footer,
  children,
  className,
  ...nativeProps
}: CardProps) {
  return (
    <div
      {...nativeProps}
      className={cn(
        "flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 text-content",
        className,
      )}
    >
      {(title || actions) && (
        <div className="flex items-center justify-between gap-2">
          {title && <h3 className="text-lg font-semibold">{title}</h3>}
          {actions}
        </div>
      )}
      {children}
      {footer && <div className="border-t border-border pt-4">{footer}</div>}
    </div>
  );
}
