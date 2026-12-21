import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  title?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  headingLevel?: 2 | 3;
  flush?: boolean;
};

export function Card({
  title,
  actions,
  footer,
  headingLevel = 2,
  flush = false,
  children,
  className,
  ...nativeProps
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div
      {...nativeProps}
      className={cn(
        "flex flex-col rounded-lg border border-border bg-canvas text-content",
        className,
      )}
    >
      {(title || actions) && (
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
          {title && (
            <Heading className="text-base font-semibold">{title}</Heading>
          )}
          {actions}
        </div>
      )}
      <div className={flush ? undefined : "p-4"}>{children}</div>
      {footer && (
        <div className="border-t border-border px-4 py-3 text-sm text-content-muted">
          {footer}
        </div>
      )}
    </div>
  );
}
