import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Prose } from "./Prose";

describe("Prose", () => {
  it("renders its children", () => {
    render(
      <Prose>
        <h2>Terms</h2>
        <p>Some text</p>
      </Prose>,
    );
    expect(screen.getByRole("heading", { name: "Terms" })).toBeInTheDocument();
    expect(screen.getByText("Some text")).toBeInTheDocument();
  });
});
