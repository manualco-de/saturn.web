import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Finding, Report } from "../../../api/types";
import { completedReport } from "../../../mocks/handlers/scans";
import { ScanReport } from "./ScanReport";

const writeText = vi.fn();

beforeEach(() => {
  writeText.mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
});
afterEach(() => writeText.mockReset());

const [finding] = completedReport.findings as [Finding];

describe("ScanReport", () => {
  it("shows the whole report", () => {
    render(<ScanReport report={completedReport} />);
    const { summary } = completedReport;

    expect(
      screen.getByRole("img", { name: "Grade F, 42 out of 100" }),
    ).toBeInTheDocument();
    expect(screen.getByText(summary.headline)).toBeInTheDocument();
    expect(screen.getByText(summary.counts)).toBeInTheDocument();
    expect(
      screen.getByText(summary.top_priorities.join("")),
    ).toBeInTheDocument();
    expect(screen.getByText(summary.strongest_area)).toBeInTheDocument();
    expect(screen.getByText(summary.weakest_area)).toBeInTheDocument();
    expect(screen.getAllByRole("meter")).toHaveLength(2);
    expect(
      screen.getByRole("meter", { name: "security headers" }),
    ).toBeVisible();
    expect(screen.getAllByLabelText(finding.title)).toHaveLength(1);
    expect(screen.getByText(summary.not_covered)).toBeInTheDocument();
  });

  it("copies exactly the finding's fix prompt", async () => {
    render(<ScanReport report={completedReport} />);
    const card = screen.getByLabelText(finding.title);

    await userEvent.click(
      within(card).getByRole("button", { name: "Copy fix prompt" }),
    );

    expect(writeText).toHaveBeenCalledWith(finding.fix_prompt);
  });

  it("copies the combined prompt", async () => {
    render(<ScanReport report={completedReport} />);

    await userEvent.click(
      screen.getByRole("button", { name: "Copy combined prompt" }),
    );

    expect(writeText).toHaveBeenCalledWith(completedReport.combined_fix_prompt);
  });

  it("hides the combined prompt when it is empty", () => {
    render(
      <ScanReport report={{ ...completedReport, combined_fix_prompt: "" }} />,
    );

    expect(
      screen.queryByText("Fix everything at once"),
    ).not.toBeInTheDocument();
  });

  it("shows a success message when there are no findings", () => {
    const clean: Report = {
      ...completedReport,
      findings: [],
      combined_fix_prompt: "",
    };
    render(<ScanReport report={clean} />);

    expect(screen.getByText("We found no issues in this scan.")).toBeVisible();
    expect(screen.queryByText("Findings")).not.toBeInTheDocument();
  });

  it("renders evidence as text", () => {
    const hostile: Report = {
      ...completedReport,
      findings: [{ ...finding, evidence: [{ match: "<script>x</script>" }] }],
    };
    const { container } = render(<ScanReport report={hostile} />);

    expect(screen.getByText("<script>x</script>")).toBeInTheDocument();
    expect(container.querySelector("script")).toBeNull();
  });
});
