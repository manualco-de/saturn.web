import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge, type BadgeTone } from "./Badge";

describe("Badge", () => {
  it.each<BadgeTone>(["neutral", "info", "success", "warning", "danger"])(
    "renders its children for the %s tone",
    (tone) => {
      render(<Badge tone={tone}>Verified</Badge>);
      expect(screen.getByText("Verified")).toBeInTheDocument();
    },
  );
});
