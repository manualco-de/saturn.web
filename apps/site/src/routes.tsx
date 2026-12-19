import { Navigate, type RouteObject } from "react-router-dom";
import { LoginPage } from "./features/auth/LoginPage";
import { RequireAuth } from "./features/auth/RequireAuth";
import { SignUpPage } from "./features/auth/SignUpPage";
import { TargetsPlaceholderPage } from "./features/auth/TargetsPlaceholderPage";
import { VerifyEmailPage } from "./features/auth/VerifyEmailPage";

export const routes: RouteObject[] = [
  { path: "/", element: <Navigate to="/targets" replace /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/signup", element: <SignUpPage /> },
  { path: "/verify-email", element: <VerifyEmailPage /> },
  {
    element: <RequireAuth />,
    children: [{ path: "/targets", element: <TargetsPlaceholderPage /> }],
  },
];
