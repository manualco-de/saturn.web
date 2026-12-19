import type { Icon } from "@phosphor-icons/react";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { Spinner } from "../Spinner/Spinner";
import { buttonClasses, type ButtonClassOptions } from "./buttonClasses";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonClassOptions & {
    loading?: boolean;
    icon?: Icon;
  };

export function Button({
  variant,
  size = "md",
  loading = false,
  icon: IconComponent,
  type = "button",
  disabled,
  className,
  children,
  ...nativeProps
}: ButtonProps) {
  return (
    <button
      {...nativeProps}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonClasses({ variant, size }), className)}
    >
      {loading ? (
        <Spinner size="sm" />
      ) : (
        IconComponent && <IconComponent aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
