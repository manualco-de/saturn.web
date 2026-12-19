import { Alert, Button, Card, TextField } from "@saturn/ui";
import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ApiError } from "../../api/errors";
import { useLogin } from "./hooks";
import { safeNextPath } from "./safeNextPath";

const INVALID_CREDENTIALS_MESSAGE = "Email or password is incorrect.";
const RATE_LIMITED_MESSAGE = "Too many attempts. Try again later.";

const errorMessage = (error: Error): string => {
  if (!(error instanceof ApiError)) return error.message;
  if (error.code === "invalid_credentials") return INVALID_CREDENTIALS_MESSAGE;
  if (error.code === "rate_limited") return RATE_LIMITED_MESSAGE;
  return error.message;
};

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const login = useLogin();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    login.mutate(
      { email, password },
      {
        onSuccess: () =>
          navigate(safeNextPath(searchParams.get("next")), { replace: true }),
      },
    );
  };

  return (
    <main className="mx-auto max-w-md p-6">
      <Card>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <h1 className="text-xl font-semibold">Log in</h1>
          {login.error && (
            <Alert tone="danger">{errorMessage(login.error)}</Alert>
          )}
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" variant="primary" loading={login.isPending}>
            Log in
          </Button>
          <p className="text-sm">
            New here? <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </Card>
    </main>
  );
}
