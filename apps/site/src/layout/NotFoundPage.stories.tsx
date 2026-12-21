import { failing, neverAnswering } from "../mocks/overrides";
import {
  hasNo,
  inOrder,
  pageMeta,
  shows,
  type PageMeta,
  type PageStory,
} from "../prototype/pageStory";

const meta: PageMeta = {
  ...pageMeta,
  title: "Pages/Public/Not found",
  args: { route: "/this-page-does-not-exist" },
};

export default meta;

const ME = "/api/auth/me";
const HEADING = "We could not find that page";

export const SignedIn: PageStory = {
  play: inOrder(shows(HEADING), shows("Go to your sites")),
};

export const SignedOut: PageStory = {
  parameters: {
    mockApi: [
      failing("get", ME, 401, "not_authenticated", "Not authenticated."),
    ],
  },
  play: inOrder(shows(HEADING), shows("Create an account")),
};

export const CheckingSession: PageStory = {
  parameters: { mockApi: [neverAnswering("get", ME)] },
  play: inOrder(
    shows(HEADING),
    hasNo("link", "Go to your sites"),
    hasNo("link", "Create an account"),
  ),
};
