import { useQuery } from "@tanstack/react-query";
import { apiGet } from "../../api/client";

export const targetKeys = {
  all: ["targets"] as const,
  list: () => [...targetKeys.all, "list"] as const,
};

export const useTargets = () =>
  useQuery({
    queryKey: targetKeys.list(),
    queryFn: () => apiGet("/api/targets"),
  });
