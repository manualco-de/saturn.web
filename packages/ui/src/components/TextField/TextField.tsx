import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { forwardRef, useId, useState, type InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type TextFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label: string;
  hint?: string;
  error?: string;
  type?: "text" | "email" | "password";
  mono?: boolean;
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      label,
      hint,
      error,
      type = "text",
      mono = false,
      id,
      className,
      ...nativeProps
    },
    ref,
  ) {
    const [revealed, setRevealed] = useState(false);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const describedBy =
      [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

    const isPassword = type === "password";
    const ToggleIcon = revealed ? EyeSlashIcon : EyeIcon;

    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={inputId} className="text-sm font-medium text-content">
          {label}
        </label>
        <div className="relative">
          <input
            {...nativeProps}
            ref={ref}
            id={inputId}
            type={isPassword && revealed ? "text" : type}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "h-10 w-full rounded-md border bg-surface px-3 text-base text-content",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error ? "border-danger" : "border-border-strong",
              mono && "font-mono",
              isPassword && "pe-10",
              className,
            )}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setRevealed(!revealed)}
              aria-label={revealed ? "Hide password" : "Show password"}
              className="absolute inset-y-0 end-0 flex w-10 items-center justify-center text-content-muted hover:text-content focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              <ToggleIcon aria-hidden="true" size={20} />
            </button>
          )}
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
