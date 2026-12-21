import { AuthLayout, Logo } from "@saturn/ui";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const TAGLINE = "See what your site shows the internet.";
const FACTS = [
  "Checks only what anyone can see from outside.",
  "Plain-language findings, each with a fix prompt for your AI coding tool.",
  "Not a penetration test. Every report says what was not tested.",
];

// The only place AuthLayout is rendered, so every auth page shares one brand panel.
export function AuthPage({ children }: { children: ReactNode }) {
  return (
    <AuthLayout
      brand={
        <Link to="/" aria-label="Saturn home">
          <Logo />
        </Link>
      }
      tagline={TAGLINE}
      facts={FACTS}
      footer={
        <nav aria-label="Legal" className="flex justify-center gap-4">
          <Link to="/terms">Terms</Link>
          <Link to="/abuse">Report abuse</Link>
        </nav>
      }
    >
      {children}
    </AuthLayout>
  );
}
