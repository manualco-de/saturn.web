import { Alert, Button, TextField } from "@saturn/ui";
import { useState, type FormEvent } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { ApiError } from "../../api/errors";
import { AuthPage } from "./AuthPage";
import { useLogin } from "./hooks";
import { safeNextPath } from "./safeNextPath";

const INVALID_CREDENTIALS_MESSAGE = "Email or password is incorrect.";
const RATE_LIMITED_MESSAGE = "Too many attempts. Try again in a few minutes.";

const PASSWORD_RESET_MESSAGE =
  "Your password was changed. Log in with the new one.";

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
  const passwordReset = Boolean(useLocation().state?.passwordReset);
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
    <AuthPage>
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <h1 className="text-xl font-semibold">Log in</h1>
        {passwordReset && (
          <Alert tone="success">{PASSWORD_RESET_MESSAGE}</Alert>
        )}
        {login.error && (
          <Alert tone="danger">{errorMessage(login.error)}</Alert>
        )}
        <TextField
          label="Email"
          fieldSize="lg"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <div className="flex flex-col gap-1">
          <TextField
            label="Password"
            fieldSize="lg"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Link to="/forgot-password" className="self-end text-sm">
            Forgot password?
          </Link>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={login.isPending}
        >
          Log in
        </Button>
        <p className="text-sm">
          New to Saturn? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </AuthPage>
  );
}
