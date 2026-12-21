import { fireEvent, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { mockUser } from "../../mocks/handlers/auth";
import { mockScans, unlimitedQuota } from "../../mocks/handlers/scans";
import { getMockTarget } from "../../mocks/handlers/targets";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { TargetScans } from "./TargetScans";

const verifiedTarget = getMockTarget("www.example.com");
const unverifiedTarget = getMockTarget("shop.example.org");

const renderScans = (target = verifiedTarget) =>
  renderWithProviders(
    <Routes>
      <Route path="/targets/:id" element={<TargetScans target={target} />} />
      <Route path="/scans/:id" element={<p>Scan page</p>} />
    </Routes>,
    { route: `/targets/${target.id}` },
  );

describe("TargetScans", () => {
  it("starts a scan and opens its page", async () => {
    let postedTo: string | undefined;
    server.use(
      http.post("/api/targets/:id/scans", ({ params }) => {
        postedTo = params.id as string;
        return HttpResponse.json(
          {
            id: "new-scan",
            target_id: verifiedTarget.id,
            tier: "passive",
            status: "queued",
            score: null,
            grade: null,
            created_at: "2026-12-19T00:00:00Z",
            started_at: null,
            finished_at: null,
          },
          { status: 201 },
        );
      }),
    );
    renderScans();

    fireEvent.click(await screen.findByRole("button", { name: "Start scan" }));

    expect(await screen.findByText("Scan page")).toBeInTheDocument();
    expect(postedTo).toBe(verifiedTarget.id);
  });

  it("disables the button for an unverified target", async () => {
    renderScans(unverifiedTarget);

    expect(
      await screen.findByRole("button", { name: "Start scan" }),
    ).toBeDisabled();
    expect(
      screen.getByText("Verify ownership to start a scan."),
    ).toBeInTheDocument();
  });

  it("shows the message for a scan already in progress", async () => {
    server.use(
      http.post("/api/targets/:id/scans", () =>
        HttpResponse.json(
          {
            error: { code: "scan_in_progress", message: "Busy.", fields: null },
          },
          { status: 409 },
        ),
      ),
    );
    renderScans();

    fireEvent.click(await screen.findByRole("button", { name: "Start scan" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "You already have a scan running. Wait for it to finish.",
    );
  });

  it("lists scans newest first with a score badge for completed ones", async () => {
    renderScans();

    const rows = await screen.findAllByRole("row");
    expect(rows[1]).toHaveTextContent("18/12/2026");
    expect(rows[1]).toHaveTextContent("Completed");
    expect(
      screen.getByRole("img", { name: "Grade F, 42 out of 100" }),
    ).toBeInTheDocument();
    expect(rows[2]).toHaveTextContent("Failed");
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  describe("start scan rules", () => {
    const answerQuota = (quota: Partial<typeof unlimitedQuota>) =>
      server.use(
        http.get("/api/scan-quota", () =>
          HttpResponse.json({ ...unlimitedQuota, ...quota }),
        ),
      );
    const startButton = () =>
      screen.findByRole("button", { name: "Start scan" });

    it("shows no count and enables the button when there is no limit", async () => {
      renderScans();

      expect(await startButton()).toBeEnabled();
      expect(screen.queryByText(/free scans left/)).not.toBeInTheDocument();
    });

    it("shows the scans left and the reset date", async () => {
      answerQuota({ limit: 5, used: 2, remaining: 3 });
      renderScans();

      expect(
        await screen.findByText("3 of 5 free scans left this month"),
      ).toBeInTheDocument();
      expect(screen.getByText("Resets 1 Jan")).toBeInTheDocument();
    });

    it("disables the button when none are left", async () => {
      answerQuota({ limit: 5, used: 5, remaining: 0 });
      renderScans();

      expect(
        await screen.findByText(
          "You have used all 5 free scans this month. Scans reset on 1 Jan.",
        ),
      ).toBeInTheDocument();
      expect(await startButton()).toBeDisabled();
    });

    it("disables the button when the email is not verified", async () => {
      server.use(
        http.get("/api/auth/me", () =>
          HttpResponse.json({ ...mockUser, is_email_verified: false }),
        ),
      );
      renderScans();

      expect(
        await screen.findByText("Verify your email to start a scan."),
      ).toBeInTheDocument();
      expect(await startButton()).toBeDisabled();
    });

    it("links to the running scan instead of offering a new one", async () => {
      const runningScan = {
        ...mockScans[0],
        id: "running-scan",
        status: "running",
      };
      server.use(
        http.get("/api/targets/:id/scans", () =>
          HttpResponse.json([runningScan, ...mockScans]),
        ),
      );
      renderScans();

      const link = await screen.findByRole("link", {
        name: "View running scan",
      });
      expect(link).toHaveAttribute("href", "/scans/running-scan");
      expect(
        screen.queryByRole("button", { name: "Start scan" }),
      ).not.toBeInTheDocument();
    });

    it.each([
      [
        "email_not_verified",
        "Verify your email address before starting a scan.",
      ],
      [
        "target_not_verified",
        "We could not confirm ownership any more. Check the DNS record and verify again.",
      ],
      [
        "scan_in_progress",
        "You already have a scan running. Wait for it to finish.",
      ],
      [
        "monthly_limit_reached",
        "You have used all your free scans this month.",
      ],
      ["hostname_blocked", "This site cannot be scanned with Saturn."],
    ])("shows the message for %s", async (code, message) => {
      server.use(
        http.post("/api/targets/:id/scans", () =>
          HttpResponse.json(
            { error: { code, message: "Refused.", fields: null } },
            { status: 409 },
          ),
        ),
      );
      renderScans();

      fireEvent.click(await startButton());

      expect(await screen.findByRole("alert")).toHaveTextContent(message);
    });
  });
});
