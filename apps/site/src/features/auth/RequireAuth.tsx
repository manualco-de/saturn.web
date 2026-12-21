import { Alert, Button, Spinner, navItemClasses } from "@saturn/ui";
import type { ReactNode } from "react";
import {
  Navigate,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { SiteShell } from "../../layout/SiteShell";
import { useLogout, useMe } from "./hooks";

function MainNavLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => navItemClasses({ current: isActive })}
    >
      {children}
    </NavLink>
  );
}

export function RequireAuth() {
  const { data: user, isPending } = useMe();
  const logout = useLogout();
  const navigate = useNavigate();
  const location = useLocation();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }
  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  const signOut = () =>
    logout.mutate(undefined, {
      onSuccess: () => navigate("/login", { replace: true }),
    });

  return (
    <SiteShell
      nav={
        <>
          <MainNavLink to="/targets">Sites</MainNavLink>
          {user.is_admin && <MainNavLink to="/admin/checks">Admin</MainNavLink>}
        </>
      }
      userSlot={
        <div className="flex flex-col items-start gap-2">
          <span className="block max-w-full truncate">{user.email}</span>
          <Button variant="ghost" size="sm" onClick={signOut}>
            Log out
          </Button>
        </div>
      }
      banner={
        user.is_email_verified ? undefined : (
          <Alert tone="warning">Verify your email to start scans.</Alert>
        )
      }
    >
      <Outlet />
    </SiteShell>
  );
}
