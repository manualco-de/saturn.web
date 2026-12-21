import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { CopyButton } from "../CopyButton/CopyButton";

export type DefinitionListItem = {
  term: string;
  value: string;
  mono?: boolean;
  copyable?: boolean;
};

export type DefinitionListProps = HTMLAttributes<HTMLDListElement> & {
  items: DefinitionListItem[];
};

export function DefinitionList({
  items,
  className,
  ...nativeProps
}: DefinitionListProps) {
  return (
    <dl {...nativeProps} className={cn("flex flex-col gap-3", className)}>
      {items.map(({ term, value, mono, copyable }) => (
        <div
          key={term}
          className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"
        >
          <dt className="text-sm text-content-muted sm:w-32 sm:shrink-0">
            {term}
          </dt>
          <dd className="flex items-center gap-2 text-base text-content">
            <span className={cn("break-all", mono && "font-mono text-sm")}>
              {value}
            </span>
            {copyable && (
              <CopyButton text={value} aria-label={`Copy ${term}`} />
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
