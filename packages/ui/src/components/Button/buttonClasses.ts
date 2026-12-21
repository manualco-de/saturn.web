import { cn } from "../../lib/cn";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-base font-medium " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-content hover:bg-primary-hover",
  secondary:
    "border border-border-strong bg-surface text-content hover:bg-surface-subtle",
  danger: "bg-danger text-primary-content hover:opacity-90",
  ghost: "bg-transparent text-content hover:bg-surface-subtle",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-7 px-2.5",
  md: "h-8 px-3",
  lg: "h-10 px-4",
};

export type ButtonClassOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function buttonClasses({
  variant = "primary",
  size = "md",
}: ButtonClassOptions = {}): string {
  return cn(base, variantClasses[variant], sizeClasses[size]);
}
