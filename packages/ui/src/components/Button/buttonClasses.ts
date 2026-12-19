import { cn } from "../../lib/cn";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-content hover:opacity-90",
  secondary: "border border-border bg-surface text-content hover:bg-border",
  danger: "bg-danger text-primary-content hover:opacity-90",
  ghost: "bg-transparent text-content hover:bg-surface",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-base",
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
