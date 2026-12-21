import { cn } from "../lib/cn";

export type FieldSize = "md" | "lg";

const sizeClasses: Record<FieldSize, string> = {
  md: "h-8",
  lg: "h-10",
};

/** The outline, text size and focus ring shared by every text input. */
export function fieldClasses({
  error,
  size,
}: {
  error: boolean;
  size?: FieldSize;
}): string {
  return cn(
    "w-full rounded-md border bg-surface px-3 text-lg text-content sm:text-base",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
    "disabled:cursor-not-allowed disabled:opacity-50",
    error ? "border-danger" : "border-border-strong hover:border-content-muted",
    size && sizeClasses[size],
  );
}
