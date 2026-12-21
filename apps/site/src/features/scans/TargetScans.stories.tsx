import { http, HttpResponse } from "msw";
import { failing, neverAnswering } from "../../mocks/overrides";
import { mockUser } from "../../mocks/handlers/auth";
import {
  completedScan,
  mockScans,
  unlimitedQuota,
} from "../../mocks/handlers/scans";
import { getMockTarget } from "../../mocks/handlers/targets";
import {
  click,
  inOrder,
  pageMeta,
  shows,
  type PageMeta,
  type PageStory,
} from "../../prototype/pageStory";

const verifiedId = getMockTarget("www.example.com").id;
const unverifiedId = getMockTarget("shop.example.org").id;

const meta: PageMeta = {
  ...pageMeta,
  title: "Pages/Site/Scans panel",
  args: { route: `/targets/${verifiedId}` },
};

export default meta;

const SCANS = `/api/targets/${verifiedId}/scans`;
const START = "/api/targets/:id/scans";

const withQuota = (limit: number, remaining: number) =>
  http.get("/api/scan-quota", () =>
    HttpResponse.json({
      ...unlimitedQuota,
      limit,
      used: limit - remaining,
      remaining,
    }),
  );

const startRefused = (code: string, message: string) =>
  failing("post", START, 409, code, message);

export const NoLimit: PageStory = {
  play: shows("Start scan"),
};

export const ScansLeft: PageStory = {
  parameters: { mockApi: [withQuota(5, 3)] },
  play: inOrder(
    shows("3 of 5 free scans left this month"),
    shows("Resets 1 Jan"),
  ),
};

export const NoneLeft: PageStory = {
  parameters: { mockApi: [withQuota(5, 0)] },
  play: shows(
    "You have used all 5 free scans this month. Scans reset on 1 Jan.",
  ),
};

export const SiteNotVerified: PageStory = {
  args: { route: `/targets/${unverifiedId}` },
  play: shows("Verify ownership to start a scan."),
};

export const EmailNotVerified: PageStory = {
  parameters: {
    mockApi: [
      http.get("/api/auth/me", () =>
        HttpResponse.json({ ...mockUser, is_email_verified: false }),
      ),
    ],
  },
  play: shows("Verify your email to start a scan."),
};

export const ScanRunning: PageStory = {
  parameters: {
    mockApi: [
      http.get(SCANS, () =>
        HttpResponse.json([
          {
            ...completedScan,
            id: "running",
            status: "running",
            score: null,
            grade: null,
          },
          ...mockScans,
        ]),
      ),
    ],
  },
  play: shows("View running scan"),
};

export const NoScansYet: PageStory = {
  parameters: { mockApi: [http.get(SCANS, () => HttpResponse.json([]))] },
  play: shows("No scans yet. Your first one takes a minute or two."),
};

export const LoadingHistory: PageStory = {
  parameters: { mockApi: [neverAnswering("get", SCANS)] },
  play: shows("Scans"),
};

export const HistoryError: PageStory = {
  parameters: {
    mockApi: [failing("get", SCANS, 500, "internal_error", "Server error.")],
  },
  play: shows("Could not load scan history."),
};

export const Starting: PageStory = {
  parameters: { mockApi: [neverAnswering("post", START)] },
  play: inOrder(click("button", "Start scan"), async ({ canvasElement }) => {
    if (!canvasElement.querySelector("button[aria-busy]")) {
      throw new Error("Expected the Start scan button to be busy");
    }
  }),
};

export const EmailRefused: PageStory = {
  parameters: {
    mockApi: [startRefused("email_not_verified", "Email not verified.")],
  },
  play: inOrder(
    click("button", "Start scan"),
    shows("Verify your email address before starting a scan."),
  ),
};

export const OwnershipLost: PageStory = {
  parameters: {
    mockApi: [startRefused("target_not_verified", "Target not verified.")],
  },
  play: inOrder(
    click("button", "Start scan"),
    shows(
      "We could not confirm ownership any more. Check the DNS record and verify again.",
    ),
  ),
};

export const AlreadyRunning: PageStory = {
  parameters: {
    mockApi: [startRefused("scan_in_progress", "A scan is running.")],
  },
  play: inOrder(
    click("button", "Start scan"),
    shows("You already have a scan running. Wait for it to finish."),
  ),
};

export const LimitReached: PageStory = {
  parameters: {
    mockApi: [startRefused("monthly_limit_reached", "Limit reached.")],
  },
  play: inOrder(
    click("button", "Start scan"),
    shows("You have used all your free scans this month."),
  ),
};

export const HostnameBlocked: PageStory = {
  parameters: {
    mockApi: [startRefused("hostname_blocked", "Blocked.")],
  },
  play: inOrder(
    click("button", "Start scan"),
    shows("This site cannot be scanned with Saturn."),
  ),
};
