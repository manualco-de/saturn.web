import { http, HttpResponse } from "msw";
import { failing, neverAnswering } from "../../mocks/overrides";
import { getMockTarget, completedScan } from "../../mocks/handlers/targets";
import {
  pageMeta,
  shows,
  type PageMeta,
  type PageStory,
} from "../../prototype/pageStory";

const meta: PageMeta = {
  ...pageMeta,
  title: "Pages/Site/Sites list",
  args: { route: "/targets" },
};

export default meta;

const TARGETS = "/api/targets";

const verified = getMockTarget("www.example.com");
const unverified = getMockTarget("shop.example.org");

const withTargets = (targets: unknown[]) =>
  http.get(TARGETS, () => HttpResponse.json(targets));

export const Sites: PageStory = { play: shows("www.example.com") };

export const ScanRunning: PageStory = {
  parameters: {
    mockApi: [
      withTargets([
        {
          ...verified,
          latest_scan: {
            ...completedScan,
            status: "running",
            score: null,
            grade: null,
            finished_at: null,
          },
        },
      ]),
    ],
  },
  play: shows("Running"),
};

export const ScanFailed: PageStory = {
  parameters: {
    mockApi: [
      withTargets([
        {
          ...verified,
          latest_scan: {
            ...completedScan,
            status: "failed",
            score: null,
            grade: null,
          },
        },
      ]),
    ],
  },
  play: shows("Failed"),
};

export const NotScannedYet: PageStory = {
  parameters: { mockApi: [withTargets([unverified])] },
  play: shows("Not scanned yet"),
};

export const Empty: PageStory = {
  parameters: { mockApi: [withTargets([])] },
  play: shows("Add your first site"),
};

export const Loading: PageStory = {
  parameters: { mockApi: [neverAnswering("get", TARGETS)] },
  play: shows("Your sites"),
};

export const LoadError: PageStory = {
  parameters: {
    mockApi: [failing("get", TARGETS, 500, "internal_error", "Server error.")],
  },
  play: shows("Could not load your sites."),
};
