import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  title?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  headingLevel?: 2 | 3;
};

export function Card({
  title,
  actions,
  footer,
  headingLevel = 2,
  children,
  className,
  ...nativeProps
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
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
          {title && (
            <Heading className="text-xl font-semibold">{title}</Heading>
          )}
          {actions}
        </div>
      )}
      {children}
      {footer && <div className="border-t border-border pt-4">{footer}</div>}
    </div>
  );
}
