import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type AppShellProps = {
  brand: ReactNode;
  nav?: ReactNode;
  userSlot: ReactNode;
  banner?: ReactNode;
  footer?: ReactNode;
  width?: "page" | "prose";
  children: ReactNode;
};

const columnWidths = { page: "max-w-page", prose: "max-w-prose" };

export function AppShell({
  brand,
  nav,
  userSlot,
  banner,
  footer,
  width = "page",
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas font-sans text-content">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <div className="font-semibold">{brand}</div>
          <nav className="flex flex-1 flex-wrap items-center gap-4">{nav}</nav>
          <div>{userSlot}</div>
        </div>
      </header>
      {banner}
      <main
        className={cn("mx-auto w-full flex-1 px-4 py-6", columnWidths[width])}
      >
        {children}
      </main>
      {footer && (
        <footer className="border-t border-border bg-surface">
          <div className="mx-auto max-w-page px-4 py-4 text-sm text-content-muted">
            {footer}
          </div>
        </footer>
      )}
    </div>
  );
}
