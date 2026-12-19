import type { ReactNode } from "react";

export type AppShellProps = {
  brand: ReactNode;
  nav: ReactNode;
  userSlot: ReactNode;
  banner?: ReactNode;
  children: ReactNode;
};

export function AppShell({
  brand,
  nav,
  userSlot,
  banner,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas font-sans text-content">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-page items-center gap-6 px-4 py-3">
          <div className="font-semibold">{brand}</div>
          <nav className="flex flex-1 items-center gap-4">{nav}</nav>
          <div>{userSlot}</div>
        </div>
      </header>
      {banner}
      <main className="mx-auto w-full max-w-page flex-1 px-4 py-6">
        {children}
      </main>
    </div>
  );
}
