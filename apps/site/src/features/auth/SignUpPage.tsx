import { Alert, Button, Card, TextField } from "@saturn/ui";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ApiError } from "../../api/errors";
import { useRegister } from "./hooks";

const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_LENGTH = 128;
const PASSWORD_LENGTH_MESSAGE = `Use ${MIN_PASSWORD_LENGTH} to ${MAX_PASSWORD_LENGTH} characters.`;

const isPasswordLengthValid = (password: string) =>
  password.length >= MIN_PASSWORD_LENGTH &&
  password.length <= MAX_PASSWORD_LENGTH;

export function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string>();
  const register = useRegister();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!isPasswordLengthValid(password)) {
      setPasswordError(PASSWORD_LENGTH_MESSAGE);
      return;
    }
    setPasswordError(undefined);
    register.mutate({ email, password });
  };

  if (register.isSuccess) {
    return (
      <main className="mx-auto max-w-md p-6">
        <Alert tone="success">Check your inbox for a verification link</Alert>
      </main>
    );
  }

  const error = register.error;
  const fields = error instanceof ApiError ? error.fields : null;
  const showGeneralError = error && !fields;

  return (
    <main className="mx-auto max-w-md p-6">
      <Card>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <h1 className="text-xl font-semibold">Create your account</h1>
          {showGeneralError && <Alert tone="danger">{error.message}</Alert>}
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={fields?.email}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="new-password"
            hint={PASSWORD_LENGTH_MESSAGE}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={passwordError ?? fields?.password}
          />
          <Button type="submit" variant="primary" loading={register.isPending}>
            Sign up
          </Button>
          <p className="text-sm">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </Card>
    </main>
  );
}
