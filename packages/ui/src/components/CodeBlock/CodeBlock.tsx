import { useState, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { Button } from "../Button/Button";
import { CopyButton } from "../CopyButton/CopyButton";

export type CodeBlockProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  value: string;
  label?: string;
  copyLabel?: string;
  wrap?: boolean;
  collapsedLines?: number;
};

export function CodeBlock({
  value,
  label,
  copyLabel,
  wrap = false,
  collapsedLines,
  className,
  ...nativeProps
}: CodeBlockProps) {
  const [expanded, setExpanded] = useState(false);
  const lines = value.split("\n");
  const isCollapsible =
    collapsedLines !== undefined && lines.length > collapsedLines;
  const shown =
    isCollapsible && !expanded
      ? lines.slice(0, collapsedLines).join("\n")
      : value;

  return (
    <div
      {...nativeProps}
      className={cn(
        "flex flex-col rounded-md border border-border bg-surface-subtle text-content",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-1">
        {label ? (
          <span className="text-sm font-medium">{label}</span>
        ) : (
          <span />
        )}
        <CopyButton text={value} label={copyLabel} />
      </div>
      <pre
        tabIndex={0}
        className={cn(
          "p-3 font-mono text-sm",
          wrap ? "whitespace-pre-wrap break-words" : "overflow-x-auto",
        )}
      >
        <code>{shown}</code>
      </pre>
      {isCollapsible && (
        <Button
          variant="ghost"
          size="sm"
          className="m-3 mt-0 self-start"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Show all"}
        </Button>
      )}
    </div>
  );
}
