import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useMemo } from "react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routes } from "../routes";

export type PageStoryFrameProps = {
  /** The address the page opens at, such as `/login`. */
  route: string;
  /** Router state the page is opened with, such as `{ passwordReset: true }`. */
  routeState?: unknown;
};

// The real route tree in memory, so each page shows inside the frame the app gives it
// and its links work. Queries do not retry, so an error state shows at once.
export function PageStoryFrame({ route, routeState }: PageStoryFrameProps) {
  const queryClient = useMemo(
    () => new QueryClient({ defaultOptions: { queries: { retry: false } } }),
    [],
  );
  const router = useMemo(
    () =>
      createMemoryRouter(routes, {
        initialEntries: [{ pathname: route, state: routeState }],
      }),
    [route, routeState],
  );
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
