import { cn } from "../../lib/cn";

export type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  hideLabel?: boolean;
  disabled?: boolean;
};

export function Switch({
  checked,
  onCheckedChange,
  label,
  hideLabel = false,
  disabled = false,
}: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={hideLabel ? label : undefined}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium text-content",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
        "disabled:cursor-not-allowed disabled:opacity-50",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex h-6 w-11 items-center rounded-full border border-border p-0.5",
          checked ? "bg-primary" : "bg-surface",
        )}
      >
        <span
          className={cn(
            "h-5 w-5 rounded-full bg-canvas border border-border transition-transform",
            checked && "translate-x-5",
          )}
        />
      </span>
      {!hideLabel && <span>{label}</span>}
    </button>
  );
}
