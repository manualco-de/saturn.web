import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { CopyButton } from "../CopyButton/CopyButton";

export type CodeBlockProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  value: string;
  label?: string;
  copyLabel?: string;
  wrap?: boolean;
};

export function CodeBlock({
  value,
  label,
  copyLabel,
  wrap = false,
  className,
  ...nativeProps
}: CodeBlockProps) {
  return (
    <div
      {...nativeProps}
      className={cn(
        "flex flex-col gap-2 rounded-md border border-border bg-surface p-3 text-content",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {label ? (
          <span className="text-sm font-semibold">{label}</span>
        ) : (
          <span />
        )}
        <CopyButton text={value} label={copyLabel} />
      </div>
      <pre
        tabIndex={0}
        className={cn(
          "font-mono text-sm",
          wrap ? "whitespace-pre-wrap break-words" : "overflow-x-auto",
        )}
      >
        <code>{value}</code>
      </pre>
    </div>
  );
}
