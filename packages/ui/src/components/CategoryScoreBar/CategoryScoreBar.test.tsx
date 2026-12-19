import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CategoryScoreBar } from "./CategoryScoreBar";

describe("CategoryScoreBar", () => {
  it("is a meter named by its label and valued by the score", () => {
    render(<CategoryScoreBar label="Headers" score={45} />);
    const meter = screen.getByRole("meter", { name: "Headers" });
    expect(meter).toHaveAttribute("aria-valuenow", "45");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "100");
  });

  it.each([
    [150, "100"],
    [-20, "0"],
  ])("clamps a score of %s to %s", (score, expected) => {
    render(<CategoryScoreBar label="TLS" score={score} />);
    expect(screen.getByRole("meter", { name: "TLS" })).toHaveAttribute(
      "aria-valuenow",
      expected,
    );
  });
});
