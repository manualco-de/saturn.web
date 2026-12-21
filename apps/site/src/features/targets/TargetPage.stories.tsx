import { http, HttpResponse } from "msw";
import { userEvent, within } from "storybook/test";
import { failing, neverAnswering } from "../../mocks/overrides";
import { getMockTarget } from "../../mocks/handlers/targets";
import {
  click,
  inOrder,
  pageMeta,
  shows,
  type PageMeta,
  type PageStory,
} from "../../prototype/pageStory";

const verified = getMockTarget("www.example.com");
const unverified = getMockTarget("shop.example.org");

const meta: PageMeta = {
  ...pageMeta,
  title: "Pages/Site/Site detail",
  args: { route: `/targets/${unverified.id}` },
};

export default meta;

const TARGET = "/api/targets/:id";
const VERIFY = "/api/targets/:id/verify";
const withRoute = (id: string) => ({ args: { route: `/targets/${id}` } });

export const NotVerified: PageStory = {
  play: shows("Prove you own this site"),
};

export const Checking: PageStory = {
  parameters: { mockApi: [neverAnswering("post", VERIFY)] },
  play: click("button", "Check now"),
};

export const RecordNotFoundYet: PageStory = {
  parameters: {
    mockApi: [
      failing("post", VERIFY, 422, "verification_failed", "No TXT record."),
    ],
  },
  play: inOrder(
    click("button", "Check now"),
    shows("We could not find the record yet."),
  ),
};

export const Verified: PageStory = {
  ...withRoute(verified.id),
  play: shows(/Ownership verified on/),
};

export const ConfirmDelete: PageStory = {
  play: inOrder(
    click("button", "Delete site"),
    shows("Delete shop.example.org?"),
  ),
};

export const DeleteFailed: PageStory = {
  parameters: {
    mockApi: [
      failing("delete", TARGET, 500, "internal_error", "Could not delete."),
    ],
  },
  play: inOrder(
    click("button", "Delete site"),
    async () => {
      const dialog = await within(document.body).findByRole("dialog");
      await userEvent.click(
        within(dialog).getByRole("button", { name: "Delete site" }),
      );
    },
    shows("Could not delete."),
  ),
};

export const Loading: PageStory = {
  parameters: { mockApi: [neverAnswering("get", TARGET)] },
};

export const NotFound: PageStory = {
  parameters: {
    mockApi: [failing("get", TARGET, 404, "target_not_found", "Not found.")],
  },
  play: shows("We could not find that page"),
};

export const LoadError: PageStory = {
  parameters: {
    mockApi: [failing("get", TARGET, 500, "internal_error", "Server error.")],
  },
  play: shows("Could not load this site."),
};

export const AfterVerify: PageStory = {
  parameters: {
    mockApi: [
      http.post(VERIFY, () =>
        HttpResponse.json({
          ...unverified,
          verified: true,
          verified_at: "2026-12-19T00:00:00Z",
        }),
      ),
    ],
  },
  play: inOrder(click("button", "Check now"), shows(/Ownership verified on/)),
};
