import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useFieldDescription } from "../../lib/useFieldDescription";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "children"
> & {
  label: ReactNode;
  hint?: string;
  error?: string;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    { label, hint, error, id, className, ...nativeProps },
    ref,
  ) {
    const { fieldId, hintId, errorId, describedBy } = useFieldDescription({
      id,
      hint,
      error,
    });

    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-start gap-2">
          <input
            {...nativeProps}
            ref={ref}
            id={fieldId}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0 rounded-sm border bg-surface accent-primary",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error ? "border-danger" : "border-border-strong",
              className,
            )}
          />
          <label htmlFor={fieldId} className="text-base text-content">
            {label}
          </label>
        </div>
        {hint && (
          <p id={hintId} className="text-sm text-content-muted">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="text-sm text-danger">
            {error}
          </p>
        )}
      </div>
    );
  },
);
