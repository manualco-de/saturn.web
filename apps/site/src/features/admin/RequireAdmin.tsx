import { Spinner } from "@saturn/ui";
import { Outlet } from "react-router-dom";
import { NotFoundContent } from "../../layout/NotFoundContent";
import { useMe } from "../auth/hooks";

// Must be rendered inside RequireAuth, which handles signed-out visitors.
export function RequireAdmin() {
  const { data: user, isPending } = useMe();

  if (isPending) return <Spinner />;
  if (!user?.is_admin) {
    return <NotFoundContent />;
  }
  return <Outlet />;
}
