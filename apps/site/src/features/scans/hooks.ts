import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "../../api/client";
import type { ScanSummary } from "../../api/types";

export const POLL_INTERVAL_MS = 3000;

export const scanKeys = {
  all: ["scans"] as const,
  list: (targetId: string) => [...scanKeys.all, "list", targetId] as const,
  detail: (id: string) => [...scanKeys.all, "detail", id] as const,
  quota: ["scan-quota"] as const,
};

export const isScanActive = (status: ScanSummary["status"]) =>
  status === "queued" || status === "running";

export const useTargetScans = (targetId: string) =>
  useQuery({
    queryKey: scanKeys.list(targetId),
    queryFn: () =>
      apiGet("/api/targets/{id}/scans", { params: { path: { id: targetId } } }),
  });

export const useStartScan = (targetId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiPost("/api/targets/{id}/scans", {
        params: { path: { id: targetId } },
      }),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: scanKeys.list(targetId) }),
        queryClient.invalidateQueries({ queryKey: scanKeys.quota }),
      ]),
  });
};

export const useScanQuota = () =>
  useQuery({
    queryKey: scanKeys.quota,
    queryFn: () => apiGet("/api/scan-quota"),
  });

export const useScan = (scanId: string) =>
  useQuery({
    queryKey: scanKeys.detail(scanId),
    queryFn: () =>
      apiGet("/api/scans/{id}", { params: { path: { id: scanId } } }),
    retry: false,
    refetchInterval: ({ state }) =>
      state.data && isScanActive(state.data.status) ? POLL_INTERVAL_MS : false,
  });
