import { failing, neverAnswering, unreachable } from "../../mocks/overrides";
import {
  click,
  fillIn,
  inOrder,
  pageMeta,
  shows,
  type PageMeta,
  type PageStory,
} from "../../prototype/pageStory";

const meta: PageMeta = {
  ...pageMeta,
  title: "Pages/Auth/Log in",
  args: { route: "/login" },
};

export default meta;

const LOGIN = "/api/auth/login";

const logIn = inOrder(
  fillIn("Email", "owner@example.com"),
  fillIn("Password", "not-my-password"),
  click("button", "Log in"),
);

export const Empty: PageStory = { play: shows("New to Saturn?") };

export const WrongCredentials: PageStory = {
  parameters: {
    mockApi: [
      failing(
        "post",
        LOGIN,
        401,
        "invalid_credentials",
        "The email or password is incorrect.",
      ),
    ],
  },
  play: inOrder(logIn, shows("Email or password is incorrect.")),
};

export const RateLimited: PageStory = {
  parameters: {
    mockApi: [
      failing(
        "post",
        LOGIN,
        429,
        "rate_limited",
        "Too many requests. Try again later.",
      ),
    ],
  },
  play: inOrder(logIn, shows("Too many attempts. Try again in a few minutes.")),
};

export const Submitting: PageStory = {
  parameters: { mockApi: [neverAnswering("post", LOGIN)] },
  play: inOrder(logIn, async ({ canvasElement }) => {
    const button = canvasElement.querySelector("button[aria-busy]");
    if (!button) throw new Error("Expected the Log in button to be busy");
  }),
};

export const NetworkError: PageStory = {
  parameters: { mockApi: [unreachable("post", LOGIN)] },
  play: inOrder(logIn, shows("Could not reach the server.")),
};

export const AfterPasswordReset: PageStory = {
  args: { routeState: { passwordReset: true } },
  play: shows("Your password was changed. Log in with the new one."),
};
