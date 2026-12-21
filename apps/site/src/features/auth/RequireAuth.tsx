import { Alert, Button, Spinner } from "@saturn/ui";
import {
  Link,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { SiteShell } from "../../layout/SiteShell";
import { useLogout, useMe } from "./hooks";

export function RequireAuth() {
  const { data: user, isPending } = useMe();
  const logout = useLogout();
  const navigate = useNavigate();
  const location = useLocation();

  if (isPending) return <Spinner />;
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
          <Link to="/targets">Sites</Link>
          {user.is_admin && <Link to="/admin/checks">Admin</Link>}
        </>
      }
      userSlot={
        <div className="flex items-center gap-3 text-sm">
          <span>{user.email}</span>
          <Button variant="secondary" size="sm" onClick={signOut}>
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
