import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPatch } from "../../api/client";
import type { CheckItem, CheckUpdate } from "../../api/types";

export const adminCheckKeys = {
  all: ["admin", "checks"] as const,
};

export const useAdminChecks = () =>
  useQuery({
    queryKey: adminCheckKeys.all,
    queryFn: (): Promise<CheckItem[]> => apiGet("/api/admin/checks"),
  });

type CheckChange = { key: string; update: CheckUpdate };

export const useUpdateCheck = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ key, update }: CheckChange) =>
      apiPatch("/api/admin/checks/{key}", {
        params: { path: { key } },
        body: update,
      }),
    onMutate: async ({ key, update }) => {
      await queryClient.cancelQueries({ queryKey: adminCheckKeys.all });
      const previous = queryClient.getQueryData<CheckItem[]>(
        adminCheckKeys.all,
      );
      queryClient.setQueryData<CheckItem[]>(adminCheckKeys.all, (checks) =>
        checks?.map((check) =>
          check.key === key ? { ...check, ...update } : check,
        ),
      );
      return { previous };
    },
    onError: (_error, _change, context) =>
      queryClient.setQueryData(adminCheckKeys.all, context?.previous),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: adminCheckKeys.all }),
  });
};
