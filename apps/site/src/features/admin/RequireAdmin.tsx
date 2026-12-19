import { PageHeader, Spinner } from "@saturn/ui";
import { Outlet } from "react-router-dom";
import { useMe } from "../auth/hooks";

// Must be rendered inside RequireAuth, which handles signed-out visitors.
export function RequireAdmin() {
  const { data: user, isPending } = useMe();

  if (isPending) return <Spinner />;
  if (!user?.is_admin) {
    return (
      <main className="mx-auto max-w-4xl p-6">
        <PageHeader title="Page not found" />
      </main>
    );
  }
  return <Outlet />;
}
