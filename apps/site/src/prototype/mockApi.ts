import type { RequestHandler } from "msw";
import type { SetupWorker } from "msw/browser";
import { handlers } from "../mocks/handlers";

let startedWorker: Promise<SetupWorker> | undefined;

// msw/browser is imported lazily because it cannot be loaded outside a browser.
const startWorker = async (): Promise<SetupWorker> => {
  const { setupWorker } = await import("msw/browser");
  const worker = setupWorker(...handlers);
  await worker.start({
    onUnhandledRequest: "bypass",
    quiet: true,
    // Relative, so a static Storybook build also works below a sub-path.
    serviceWorker: { url: "./mockServiceWorker.js" },
  });
  return worker;
};

// The default handlers answer every API call; a story's handlers go in front of them.
export const applyStoryHandlers = async (storyHandlers: RequestHandler[]) => {
  startedWorker ??= startWorker();
  const worker = await startedWorker;
  worker.resetHandlers();
  worker.use(...storyHandlers);
};
