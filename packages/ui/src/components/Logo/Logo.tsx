import { cn } from "../../lib/cn";

export type LogoProps = {
  variant?: "full" | "mark";
  size?: "sm" | "md";
};

const markSizes = { sm: "h-5 w-5", md: "h-7 w-7" };
const wordSizes = { sm: "text-base", md: "text-xl" };

export function Logo({ variant = "full", size = "md" }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Saturn"
      className="inline-flex items-center gap-2 font-semibold tracking-tight text-content"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={cn("shrink-0", markSizes[size])}
      >
        <circle cx="16" cy="16" r="9" />
        <ellipse cx="16" cy="16" rx="15" ry="5" transform="rotate(-25 16 16)" />
      </svg>
      {variant === "full" && (
        <span aria-hidden="true" className={wordSizes[size]}>
          Saturn
        </span>
      )}
    </span>
  );
}
