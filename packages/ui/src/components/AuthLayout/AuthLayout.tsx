import type { ReactNode } from "react";

export type AuthLayoutProps = {
  brand: ReactNode;
  tagline: string;
  facts: string[];
  footer?: ReactNode;
  children: ReactNode;
};

function RingArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      className="pointer-events-none absolute -bottom-24 -right-24 size-96 opacity-20"
    >
      <circle cx="100" cy="100" r="95" strokeWidth="1" />
      <circle cx="100" cy="100" r="70" strokeWidth="1" />
      <circle cx="100" cy="100" r="45" strokeWidth="1" />
      <ellipse cx="100" cy="100" rx="95" ry="30" strokeWidth="1" />
    </svg>
  );
}

export function AuthLayout({
  brand,
  tagline,
  facts,
  footer,
  children,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas font-sans text-content lg:flex-row">
      <aside className="relative overflow-hidden bg-brand-panel px-6 py-4 text-brand-panel-content lg:flex lg:w-5/12 lg:flex-col lg:justify-between lg:p-12">
        <div className="relative font-semibold">{brand}</div>
        <div className="relative hidden lg:block">
          <p className="text-3xl font-semibold">{tagline}</p>
          <ul className="mt-8 space-y-4">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <RingArt />
      </aside>
      <div className="flex flex-1 flex-col px-4 py-8">
        <main className="m-auto w-full max-w-form">{children}</main>
        {footer && (
          <footer className="mt-8 text-center text-sm text-content-muted">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}
