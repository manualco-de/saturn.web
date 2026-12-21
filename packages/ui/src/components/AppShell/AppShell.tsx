import { useEffect, useId, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { buttonClasses } from "../Button/buttonClasses";

export type AppShellProps = {
  brand: ReactNode;
  nav: ReactNode;
  userSlot: ReactNode;
  banner?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
};

export function AppShell({
  brand,
  nav,
  userSlot,
  banner,
  footer,
  children,
}: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-canvas font-sans text-content">
      <div className="flex h-12 items-center justify-between border-b border-border px-4 lg:hidden">
        {brand}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls={sidebarId}
          onClick={() => setMenuOpen(true)}
          className={buttonClasses({ variant: "ghost", size: "sm" })}
        >
          Open menu
        </button>
      </div>
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-backdrop lg:hidden"
        />
      )}
      <div
        id={sidebarId}
        // A click on any link inside the sidebar means the user is navigating.
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setMenuOpen(false);
        }}
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-nav flex-col border-r border-border bg-surface shadow-overlay lg:z-auto lg:flex lg:bg-canvas lg:shadow-none",
          menuOpen ? "flex" : "hidden",
        )}
      >
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-border px-4">
          {brand}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className={cn(
              buttonClasses({ variant: "ghost", size: "sm" }),
              "lg:hidden",
            )}
          >
            Close menu
          </button>
        </header>
        <nav
          aria-label="Main"
          className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-2"
        >
          {nav}
        </nav>
        <footer className="flex flex-col gap-3 border-t border-border p-4 text-xs text-content-muted">
          <div className="min-w-0 truncate text-sm">{userSlot}</div>
          {footer}
        </footer>
      </div>
      <div className="lg:pl-(--container-nav)">
        {banner}
        <main className="w-full max-w-page px-4 py-6 md:px-6 xl:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
