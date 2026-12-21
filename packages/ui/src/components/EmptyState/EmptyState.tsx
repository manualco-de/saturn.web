import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type EmptyStateProps = {
  title: string;
  headingLevel?: 1 | 2;
  description?: string;
  icon?: Icon;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  headingLevel = 2,
  description,
  icon: StateIcon,
  children,
  actions,
  className,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className={cn("flex flex-col items-start gap-4 py-8", className)}>
      {StateIcon && (
        <StateIcon size={24} aria-hidden className="text-content-muted" />
      )}
      <div className="flex max-w-prose flex-col gap-1">
        <Heading className="text-xl font-semibold tracking-tight">
          {title}
        </Heading>
        {description && (
          <p className="text-base text-content-muted">{description}</p>
        )}
      </div>
      {children}
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
