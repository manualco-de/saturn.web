import {
  MonitorIcon,
  MoonIcon,
  SunIcon,
  type Icon,
} from "@phosphor-icons/react";
import { cn } from "../../lib/cn";

export type ThemeValue = "system" | "light" | "dark";

export type ThemeToggleProps = {
  value: ThemeValue;
  onChange: (value: ThemeValue) => void;
};

const options: { value: ThemeValue; label: string; icon: Icon }[] = [
  { value: "system", label: "System theme", icon: MonitorIcon },
  { value: "light", label: "Light theme", icon: SunIcon },
  { value: "dark", label: "Dark theme", icon: MoonIcon },
];

export function ThemeToggle({ value, onChange }: ThemeToggleProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="inline-flex rounded-md border border-border bg-surface p-0.5"
    >
      {options.map(({ value: optionValue, label, icon: OptionIcon }) => {
        const checked = optionValue === value;
        return (
          <button
            key={optionValue}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={label}
            onClick={() => onChange(optionValue)}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-sm",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              checked
                ? "bg-primary-subtle text-primary"
                : "text-content-muted hover:text-content",
            )}
          >
            <OptionIcon aria-hidden="true" size={18} />
          </button>
        );
      })}
    </div>
  );
}
