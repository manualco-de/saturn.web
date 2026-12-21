import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Severity } from "../../types";
import { SeverityTag } from "./SeverityTag";

describe("SeverityTag", () => {
  it.each<[Severity, string]>([
    ["critical", "Critical"],
    ["high", "High"],
    ["medium", "Medium"],
    ["low", "Low"],
    ["info", "Info"],
  ])("renders the %s severity as %s", (severity, label) => {
    render(<SeverityTag severity={severity} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("is not uppercase", () => {
    render(<SeverityTag severity="high" />);
    expect(screen.getByText("High")).not.toHaveClass("uppercase");
  });
});
