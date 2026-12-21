import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "../../api/client";
import { ApiError } from "../../api/errors";
import type { User } from "../../api/types";

type Credentials = { email: string; password: string };

// The sign-up page has no terms checkbox until SAT-103, which removes this.
const TEMPORARY_TERMS = {
  accepted_terms: true,
  terms_version: "pending",
} as const;

export const useRegister = () =>
  useMutation({
    mutationFn: (credentials: Credentials) =>
      apiPost("/api/auth/register", {
        body: { ...credentials, ...TEMPORARY_TERMS },
      }),
  });

export const useVerifyEmail = () =>
  useMutation({
    mutationFn: (token: string) =>
      apiPost("/api/auth/verify-email", { body: { token } }),
  });

const ME_QUERY_KEY = ["auth", "me"];

export const useMe = () =>
  useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: async (): Promise<User | null> => {
      try {
        return await apiGet("/api/auth/me");
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
      }
    },
  });

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (credentials: Credentials) =>
      apiPost("/api/auth/login", { body: credentials }),
    onSuccess: (user) => queryClient.setQueryData(ME_QUERY_KEY, user),
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => apiPost("/api/auth/logout"),
    onSuccess: () => queryClient.clear(),
  });
};
