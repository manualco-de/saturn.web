import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./Logo";

describe("Logo", () => {
  it.each(["full", "mark"] as const)(
    "is an image named Saturn in the %s variant",
    (variant) => {
      render(<Logo variant={variant} />);
      expect(screen.getByRole("img", { name: "Saturn" })).toBeInTheDocument();
    },
  );
});
