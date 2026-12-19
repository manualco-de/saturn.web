import { useMutation } from "@tanstack/react-query";
import { apiPost } from "../../api/client";

type Credentials = { email: string; password: string };

export const useRegister = () =>
  useMutation({
    mutationFn: (credentials: Credentials) =>
      apiPost("/api/auth/register", { body: credentials }),
  });

export const useVerifyEmail = () =>
  useMutation({
    mutationFn: (token: string) =>
      apiPost("/api/auth/verify-email", { body: { token } }),
  });
