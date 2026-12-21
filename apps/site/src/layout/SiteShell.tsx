import { AppShell, type AppShellProps } from "@saturn/ui";
import { BrandLink } from "./BrandLink";
import { SiteFooter } from "./SiteFooter";

export type SiteShellProps = Omit<AppShellProps, "brand" | "footer">;

// The only place AppShell is rendered, so every page shares one frame.
export function SiteShell(props: SiteShellProps) {
  return <AppShell {...props} brand={<BrandLink />} footer={<SiteFooter />} />;
}
