import { CheckIcon, CopyIcon, WarningIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Button, type ButtonProps } from "../Button/Button";

const FEEDBACK_MS = 2000;

type CopyState = "idle" | "copied" | "failed";

export type CopyButtonProps = Omit<
  ButtonProps,
  "children" | "icon" | "onClick" | "loading"
> & {
  text: string;
  label?: string;
};

const feedback = {
  idle: { icon: CopyIcon, label: undefined },
  copied: { icon: CheckIcon, label: "Copied" },
  failed: { icon: WarningIcon, label: "Copy failed" },
} as const;

export function CopyButton({
  text,
  label = "Copy",
  variant = "secondary",
  size = "sm",
  ...buttonProps
}: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setState("idle"), FEEDBACK_MS);
  }

  const { icon, label: feedbackLabel } = feedback[state];
  return (
    <Button
      {...buttonProps}
      variant={variant}
      size={size}
      icon={icon}
      onClick={copy}
    >
      {feedbackLabel ?? label}
    </Button>
  );
}
