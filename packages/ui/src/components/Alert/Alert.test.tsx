import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Alert, type AlertTone } from "./Alert";

describe("Alert", () => {
  it.each<AlertTone>(["danger", "warning"])(
    "a %s alert has role alert",
    (tone) => {
      render(<Alert tone={tone}>Message</Alert>);
      expect(screen.getByRole("alert")).toHaveTextContent("Message");
    },
  );

  it.each<AlertTone>(["info", "success"])(
    "a %s alert has role status",
    (tone) => {
      render(<Alert tone={tone}>Message</Alert>);
      expect(screen.getByRole("status")).toHaveTextContent("Message");
    },
  );

  it("renders the title when given", () => {
    render(
      <Alert tone="info" title="Heads up">
        Message
      </Alert>,
    );
    expect(screen.getByText("Heads up")).toBeInTheDocument();
  });

  it("renders actions", () => {
    render(
      <Alert tone="info" actions={<button>Retry</button>}>
        Failed
      </Alert>,
    );
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });
});
