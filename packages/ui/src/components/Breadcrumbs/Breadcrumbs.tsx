import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type BreadcrumbsProps = {
  items: ReactNode[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-content-muted">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={index}
              aria-current={isLast ? "page" : undefined}
              className={cn(
                "flex items-center gap-2",
                isLast ? "font-medium text-content" : "[&_a]:no-underline",
              )}
            >
              {item}
              {!isLast && (
                <span aria-hidden="true" className="text-border-strong">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
