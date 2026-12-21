import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type ProseProps = HTMLAttributes<HTMLDivElement>;

export function Prose({ className, ...nativeProps }: ProseProps) {
  return (
    <div
      {...nativeProps}
      className={cn(
        "max-w-prose text-lg/relaxed text-content",
        "[&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold",
        "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold",
        "[&_p]:my-4",
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6",
        "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6",
        "[&_li]:my-1",
        "[&_a]:underline",
        className,
      )}
    />
  );
}
