import { Navigate, type RouteObject } from "react-router-dom";
import { ChecklistPage } from "./features/admin/ChecklistPage";
import { RequireAdmin } from "./features/admin/RequireAdmin";
import { LoginPage } from "./features/auth/LoginPage";
import { RequireAuth } from "./features/auth/RequireAuth";
import { SignUpPage } from "./features/auth/SignUpPage";
import { VerifyEmailPage } from "./features/auth/VerifyEmailPage";
import { NotFoundPage } from "./layout/NotFoundPage";
import { PublicLayout } from "./layout/PublicLayout";
import { ScanPage } from "./features/scans/ScanPage";
import { AddTargetPage } from "./features/targets/AddTargetPage";
import { TargetPage } from "./features/targets/TargetPage";
import { TargetsPage } from "./features/targets/TargetsPage";

export const routes: RouteObject[] = [
  { path: "/", element: <Navigate to="/targets" replace /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/signup", element: <SignUpPage /> },
  { path: "/verify-email", element: <VerifyEmailPage /> },
  {
    element: <RequireAuth />,
    children: [
      { path: "/targets", element: <TargetsPage /> },
      { path: "/targets/new", element: <AddTargetPage /> },
      { path: "/targets/:id", element: <TargetPage /> },
      { path: "/scans/:id", element: <ScanPage /> },
      {
        element: <RequireAdmin />,
        children: [{ path: "/admin/checks", element: <ChecklistPage /> }],
      },
    ],
  },
  {
    element: <PublicLayout />,
    children: [{ path: "*", element: <NotFoundPage /> }],
  },
];
