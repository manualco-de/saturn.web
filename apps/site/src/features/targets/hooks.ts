import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiDelete, apiGet, apiPost } from "../../api/client";
import type { Target } from "../../api/types";

export const targetKeys = {
  all: ["targets"] as const,
  list: () => [...targetKeys.all, "list"] as const,
  detail: (id: string) => [...targetKeys.all, "detail", id] as const,
};

export const useTargets = () =>
  useQuery({
    queryKey: targetKeys.list(),
    queryFn: () => apiGet("/api/targets"),
  });

export const useTarget = (id: string) =>
  useQuery({
    queryKey: targetKeys.detail(id),
    queryFn: () => apiGet("/api/targets/{id}", { params: { path: { id } } }),
    retry: false,
  });

// The add-site form has no confirmation checkbox until SAT-99, which removes this.
export const useCreateTarget = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (hostname: string) =>
      apiPost("/api/targets", {
        body: { hostname, authority_confirmed: true },
      }),
    onSuccess: (target) => {
      queryClient.setQueryData(targetKeys.detail(target.id), target);
      return queryClient.invalidateQueries({ queryKey: targetKeys.list() });
    },
  });
};

export const useVerifyTarget = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiPost("/api/targets/{id}/verify", { params: { path: { id } } }),
    onSuccess: (target: Target) => {
      queryClient.setQueryData(targetKeys.detail(id), target);
      return queryClient.invalidateQueries({ queryKey: targetKeys.list() });
    },
  });
};

export const useDeleteTarget = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiDelete("/api/targets/{id}", { params: { path: { id } } }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: targetKeys.detail(id) });
      return queryClient.invalidateQueries({ queryKey: targetKeys.list() });
    },
  });
};
