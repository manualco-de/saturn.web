import type { ReactNode } from "react";

export type AuthLayoutProps = {
  brand: ReactNode;
  tagline: string;
  facts: string[];
  footer?: ReactNode;
  children: ReactNode;
};

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 size-4 shrink-0 text-success"
    >
      <path d="M3 8.5l3.5 3.5L13 4.5" />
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
    <div className="flex min-h-screen flex-col items-center bg-canvas px-4 py-8 font-sans text-content">
      <div className="m-auto w-full max-w-form">
        <div className="mb-6 font-semibold">{brand}</div>
        <main>{children}</main>
        <hr className="my-8 border-border" />
        <p className="text-sm text-content-muted">{tagline}</p>
        <ul className="mt-4 space-y-2 text-sm text-content-muted">
          {facts.map((fact) => (
            <li key={fact} className="flex gap-2">
              <CheckIcon />
              {fact}
            </li>
          ))}
        </ul>
      </div>
      {footer && (
        <footer className="mt-8 text-center text-sm text-content-muted">
          {footer}
        </footer>
      )}
    </div>
  );
}
