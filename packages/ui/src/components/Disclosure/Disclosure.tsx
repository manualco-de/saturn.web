import { CaretRightIcon } from "@phosphor-icons/react";
import type { DetailsHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type DisclosureProps = Omit<
  DetailsHTMLAttributes<HTMLDetailsElement>,
  "open"
> & {
  summary: ReactNode;
  defaultOpen?: boolean;
};

export function Disclosure({
  summary,
  defaultOpen,
  children,
  className,
  ...nativeProps
}: DisclosureProps) {
  return (
    <details
      {...nativeProps}
      open={defaultOpen}
      className={cn(
        "group rounded-md border border-border bg-canvas text-content",
        className,
      )}
    >
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md bg-surface-subtle px-4 py-3 font-medium focus-visible:outline-2 focus-visible:outline-focus-ring [&::-webkit-details-marker]:hidden">
        <CaretRightIcon
          size={14}
          aria-hidden
          className="shrink-0 text-content-muted transition-transform group-open:rotate-90"
        />
        {summary}
      </summary>
      <div className="border-t border-border p-4">{children}</div>
    </details>
  );
}
