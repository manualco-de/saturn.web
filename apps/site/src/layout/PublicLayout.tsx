import { Logo, PublicShell, buttonClasses } from "@saturn/ui";
import { Link, Outlet } from "react-router-dom";
import { useMe } from "../features/auth/hooks";
import { SiteFooter } from "./SiteFooter";

function PublicActions() {
  const { data: user, isPending } = useMe();

  if (isPending) return null;
  if (user) {
    return (
      <Link
        to="/targets"
        className={buttonClasses({ variant: "secondary", size: "sm" })}
      >
        Your sites
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/login"
        className={buttonClasses({ variant: "ghost", size: "sm" })}
      >
        Log in
      </Link>
      <Link to="/signup" className={buttonClasses({ size: "sm" })}>
        Sign up
      </Link>
    </div>
  );
}

export function PublicLayout() {
  return (
    <PublicShell
      brand={
        <Link to="/" aria-label="Saturn home">
          <Logo />
        </Link>
      }
      actions={<PublicActions />}
      footer={<SiteFooter />}
      width="prose"
    >
      <Outlet />
    </PublicShell>
  );
}
