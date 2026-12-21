import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScoreBadge } from "./ScoreBadge";

describe("ScoreBadge", () => {
  it("exposes the grade and score as its accessible name", () => {
    render(<ScoreBadge grade="B" score={84} />);
    expect(
      screen.getByRole("img", { name: "Grade B, 84 out of 100" }),
    ).toBeInTheDocument();
  });

  it("renders grade E with its own accessible name", () => {
    render(<ScoreBadge grade="E" score={55} />);
    expect(
      screen.getByRole("img", { name: "Grade E, 55 out of 100" }),
    ).toHaveClass("text-grade-e");
  });

  it("colours the badge by its grade token", () => {
    render(<ScoreBadge grade="F" score={12} size="lg" />);
    expect(screen.getByRole("img")).toHaveClass("text-grade-f");
  });
});
