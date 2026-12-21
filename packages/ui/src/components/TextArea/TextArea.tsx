import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { fieldClasses, type FieldSize } from "../../lib/fieldClasses";
import { useFieldDescription } from "../../lib/useFieldDescription";

export type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
  error?: string;
  rows?: number;
  fieldSize?: FieldSize;
};

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    {
      label,
      hint,
      error,
      rows = 4,
      fieldSize = "md",
      id,
      className,
      ...nativeProps
    },
    ref,
  ) {
    const { fieldId, hintId, errorId, describedBy } = useFieldDescription({
      id,
      hint,
      error,
    });

    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={fieldId} className="text-sm font-medium text-content">
          {label}
        </label>
        <textarea
          {...nativeProps}
          ref={ref}
          id={fieldId}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            fieldClasses({ error: Boolean(error) }),
            fieldSize === "lg" ? "py-2.5" : "py-1.5",
            className,
          )}
        />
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
