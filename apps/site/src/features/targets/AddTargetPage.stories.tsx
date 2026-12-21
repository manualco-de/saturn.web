import { failing, neverAnswering } from "../../mocks/overrides";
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
  title: "Pages/Site/Add site",
  args: { route: "/targets/new" },
};

export default meta;

const TARGETS = "/api/targets";
const HOSTNAME = "Hostname";
const AUTHORITY =
  "I own this site or have the owner's written permission to test it.";

const fillAndSubmit = inOrder(
  fillIn(HOSTNAME, "www.example.com"),
  click("button", "Add site"),
);

const fillConfirmAndSubmit = inOrder(
  fillIn(HOSTNAME, "www.example.com"),
  click("checkbox", AUTHORITY),
  click("button", "Add site"),
);

export const Empty: PageStory = { play: shows(AUTHORITY) };

export const AuthorityNotConfirmed: PageStory = {
  play: inOrder(
    fillAndSubmit,
    shows("Confirm you are authorised to add this site."),
  ),
};

export const InvalidHostname: PageStory = {
  parameters: {
    mockApi: [
      failing("post", TARGETS, 422, "invalid_hostname", "Invalid.", {
        hostname: "Enter a valid hostname, such as www.example.com.",
      }),
    ],
  },
  play: inOrder(
    fillConfirmAndSubmit,
    shows("Enter a valid hostname, such as www.example.com."),
  ),
};

export const AlreadyAdded: PageStory = {
  parameters: {
    mockApi: [failing("post", TARGETS, 409, "target_exists", "Exists.")],
  },
  play: inOrder(
    fillConfirmAndSubmit,
    shows("You have already added this site."),
  ),
};

export const BlockedHostname: PageStory = {
  parameters: {
    mockApi: [failing("post", TARGETS, 422, "hostname_blocked", "Blocked.")],
  },
  play: inOrder(
    fillConfirmAndSubmit,
    shows("This site cannot be scanned with Saturn."),
  ),
};

export const Submitting: PageStory = {
  parameters: { mockApi: [neverAnswering("post", TARGETS)] },
  play: fillConfirmAndSubmit,
};

export const Error: PageStory = {
  parameters: {
    mockApi: [failing("post", TARGETS, 500, "internal_error", "Server error.")],
  },
  play: inOrder(fillConfirmAndSubmit, shows("Server error.")),
};
