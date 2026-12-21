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
    <div
      className={cn(
        "flex flex-col items-center gap-4 px-6 py-12 text-center",
        className,
      )}
    >
      {StateIcon && (
        <div
          aria-hidden
          className="relative flex size-24 items-center justify-center"
        >
          <span className="absolute inset-0 rounded-full border border-border" />
          <span className="absolute inset-3 rounded-full border border-border" />
          <span className="absolute inset-6 rounded-full bg-primary-subtle" />
          <StateIcon size={32} className="relative text-primary" />
        </div>
      )}
      <div className="flex max-w-prose flex-col gap-1">
        <Heading className="text-xl font-semibold">{title}</Heading>
        {description && (
          <p className="text-sm text-content-muted">{description}</p>
        )}
      </div>
      {children}
      {actions && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
