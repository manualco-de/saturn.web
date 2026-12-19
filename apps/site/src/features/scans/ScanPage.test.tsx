import { act, screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { completedScan, failedScan } from "../../mocks/handlers/scans";
import { server } from "../../mocks/server";
import { renderWithProviders } from "../../test/render";
import { ScanPage } from "./ScanPage";

const renderPage = (id: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/scans/:id" element={<ScanPage />} />
    </Routes>,
    { route: `/scans/${id}` },
  );

const detail = (status: string) => ({
  ...completedScan,
  status,
  hostname: "www.example.com",
  error: null,
  report: null,
  ...(status === "completed" ? {} : { score: null, grade: null }),
});

afterEach(() => vi.useRealTimers());

describe("ScanPage", () => {
  it("polls while running, then stops once completed", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let requests = 0;
    server.use(
      http.get("/api/scans/:id", () => {
        requests += 1;
        return HttpResponse.json(
          detail(requests < 3 ? "running" : "completed"),
        );
      }),
    );
    renderPage(completedScan.id);

    expect(
      await screen.findByText(
        "Scanning www.example.com. This usually takes a minute or two.",
      ),
    ).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(3000));
    await act(() => vi.advanceTimersByTimeAsync(3000));
    expect(
      await screen.findByRole("img", { name: "Grade F, 42 out of 100" }),
    ).toBeInTheDocument();

    const settled = requests;
    await act(() => vi.advanceTimersByTimeAsync(10000));
    expect(requests).toBe(settled);
  });

  it("shows the error of a failed scan", async () => {
    renderPage(failedScan.id);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "The site could not be reached.",
    );
  });

  it("shows a not-found alert", async () => {
    renderPage("missing");

    expect(await screen.findByText("Scan not found")).toBeInTheDocument();
  });
});
