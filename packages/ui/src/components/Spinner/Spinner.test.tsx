import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  it("is a status with a screen reader label", () => {
    render(<Spinner label="Scanning" />);
    expect(screen.getByRole("status")).toHaveTextContent("Scanning");
  });

  it("has a default label", () => {
    render(<Spinner />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading");
  });

  it.each(["sm", "md", "lg"] as const)("stays a status at size %s", (size) => {
    render(<Spinner size={size} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});
