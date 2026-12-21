import { CheckCircleIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type StepItem = { title: string; content?: ReactNode };

export type StepsProps = {
  items: StepItem[];
  orientation?: "vertical" | "horizontal";
  current?: number;
  className?: string;
};

export function Steps({
  items,
  orientation = "vertical",
  current,
  className,
}: StepsProps) {
  return (
    <ol
      className={cn(
        "flex gap-4",
        orientation === "vertical" ? "flex-col" : "flex-row",
        className,
      )}
    >
      {items.map((item, index) => {
        const isDone = current !== undefined && index < current;
        const isCurrent = index === current;
        return (
          <li
            key={item.title}
            aria-current={isCurrent ? "step" : undefined}
            className="flex flex-1 gap-3"
          >
            <span
              aria-hidden
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                isDone && "text-success",
                isCurrent && "bg-primary text-primary-content",
                !isDone &&
                  !isCurrent &&
                  "border border-border-strong text-content-muted",
              )}
            >
              {isDone ? <CheckCircleIcon size={24} weight="fill" /> : index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold">{item.title}</p>
              {item.content && (
                <div className="text-sm text-content-muted">{item.content}</div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
