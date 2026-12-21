import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScoreRing } from "./ScoreRing";

describe("ScoreRing", () => {
  it("exposes the grade and score as its accessible name", () => {
    render(<ScoreRing grade="B" score={84} />);
    expect(
      screen.getByRole("img", { name: "Grade B, 84 out of 100" }),
    ).toBeInTheDocument();
  });

  it("shows a score above 100 as 100", () => {
    render(<ScoreRing grade="A" score={140} />);
    expect(
      screen.getByRole("img", { name: "Grade A, 100 out of 100" }),
    ).toBeInTheDocument();
    expect(screen.getByText("100 / 100")).toBeInTheDocument();
  });

  it("shows a negative score as 0", () => {
    render(<ScoreRing grade="F" score={-5} />);
    expect(
      screen.getByRole("img", { name: "Grade F, 0 out of 100" }),
    ).toBeInTheDocument();
    expect(screen.getByText("0 / 100")).toBeInTheDocument();
  });

  it("colours the ring by its grade token", () => {
    render(<ScoreRing grade="E" score={40} />);
    expect(screen.getByRole("img")).toHaveClass("text-grade-e");
  });
});
