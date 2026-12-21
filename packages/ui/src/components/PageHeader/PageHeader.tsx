import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumbs?: ReactNode;
  mono?: boolean;
};

export function PageHeader({
  title,
  description,
  actions,
  breadcrumbs,
  mono = false,
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-2 border-b border-border pb-4">
      {breadcrumbs}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1
            className={cn(
              "font-semibold tracking-tight",
              mono ? "font-mono text-xl" : "text-2xl",
            )}
          >
            {title}
          </h1>
          {description && (
            <p className="text-sm text-content-muted">{description}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
