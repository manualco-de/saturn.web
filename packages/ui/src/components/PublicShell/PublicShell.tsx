import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type PublicShellProps = {
  brand: ReactNode;
  actions: ReactNode;
  footer?: ReactNode;
  width?: "page" | "prose";
  children: ReactNode;
};

const columnWidths = { page: "max-w-page", prose: "max-w-prose" };

export function PublicShell({
  brand,
  actions,
  footer,
  width = "page",
  children,
}: PublicShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas font-sans text-content">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-border px-4 md:px-6">
        {brand}
        {actions}
      </header>
      <main
        className={cn(
          "mx-auto w-full flex-1 px-4 py-6 md:px-6 xl:px-8",
          columnWidths[width],
        )}
      >
        {children}
      </main>
      {footer && (
        <footer className="border-t border-border px-4 py-4 text-xs text-content-muted md:px-6">
          {footer}
        </footer>
      )}
    </div>
  );
}
