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
        "flex flex-col gap-2 rounded-md border border-border bg-surface-subtle p-3 text-content",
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
        <code>{shown}</code>
      </pre>
      {isCollapsible && (
        <Button
          variant="ghost"
          size="sm"
          className="self-start"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show less" : "Show all"}
        </Button>
      )}
    </div>
  );
}
