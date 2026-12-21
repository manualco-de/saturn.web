import { AppShell, Logo, type AppShellProps } from "@saturn/ui";
import { Link } from "react-router-dom";
import { SiteFooter } from "./SiteFooter";

export type SiteShellProps = Omit<AppShellProps, "brand" | "footer">;

// The only place AppShell is rendered, so every page shares one frame.
export function SiteShell(props: SiteShellProps) {
  return (
    <AppShell
      {...props}
      brand={
        <Link to="/" aria-label="Saturn home">
          <Logo />
        </Link>
      }
      footer={<SiteFooter />}
    />
  );
}
