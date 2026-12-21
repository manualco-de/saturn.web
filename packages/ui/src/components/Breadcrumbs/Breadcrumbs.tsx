import type { ReactNode } from "react";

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
              className="flex items-center gap-2"
            >
              {item}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
