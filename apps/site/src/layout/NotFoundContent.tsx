import { buttonClasses, EmptyState } from "@saturn/ui";
import { Link } from "react-router-dom";
import { useMe } from "../features/auth/hooks";

export function NotFoundContent() {
  const { data: user, isPending } = useMe();

  return (
    <EmptyState
      headingLevel={1}
      title="We could not find that page"
      description="The link may be old, or the page may belong to another account."
      actions={
        isPending ? undefined : user ? (
          <Link to="/targets" className={buttonClasses()}>
            Go to your sites
          </Link>
        ) : (
          <>
            <Link to="/login" className={buttonClasses()}>
              Log in
            </Link>
            <Link
              to="/signup"
              className={buttonClasses({ variant: "secondary" })}
            >
              Create an account
            </Link>
          </>
        )
      }
    />
  );
}
