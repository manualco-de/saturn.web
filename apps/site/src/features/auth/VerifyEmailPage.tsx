import { Alert, Card, Spinner } from "@saturn/ui";
import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useVerifyEmail } from "./hooks";

export function VerifyEmailPage() {
  const token = useSearchParams()[0].get("token");
  const { mutate, isSuccess, isError, error } = useVerifyEmail();
  const hasPosted = useRef(false);

  useEffect(() => {
    if (!token || hasPosted.current) return;
    hasPosted.current = true;
    mutate(token);
  }, [token, mutate]);

  return (
    <main className="mx-auto max-w-md p-6">
      <Card>
        {isSuccess && (
          <Alert tone="success">
            Your email is verified. <Link to="/login">Log in</Link>
          </Alert>
        )}
        {(isError || !token) && (
          <Alert tone="danger">
            {error?.message ?? "This verification link is missing its token."}
          </Alert>
        )}
        {token && !isSuccess && !isError && <Spinner />}
      </Card>
    </main>
  );
}
