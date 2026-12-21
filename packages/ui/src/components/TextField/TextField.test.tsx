import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("is found by its label text", () => {
    render(<TextField label="Email" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("marks the input invalid and describes it with the error", () => {
    render(<TextField label="Email" error="Enter a valid email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Enter a valid email");
  });

  it("describes the input with the hint and the error", () => {
    render(<TextField label="Email" hint="Work address" error="Required" />);
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      "Work address Required",
    );
  });

  it("is valid and has no description without hint or error", () => {
    render(<TextField label="Email" />);
    const input = screen.getByLabelText("Email");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input).not.toHaveAttribute("aria-describedby");
  });

  it("calls onChange when typing", () => {
    const onChange = vi.fn();
    render(<TextField label="Email" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "a@b.co" },
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("forwards the ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<TextField label="Email" ref={ref} />);
    expect(ref.current).toBe(screen.getByLabelText("Email"));
  });

  it("sets the input type", () => {
    render(<TextField label="Password" type="password" />);
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
  });

  it("toggles a password between hidden and visible", () => {
    render(<TextField label="Password" type="password" />);
    const input = screen.getByLabelText("Password");
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");
    fireEvent.click(screen.getByRole("button", { name: "Hide password" }));
    expect(input).toHaveAttribute("type", "password");
  });

  it("has no show/hide button for other types", () => {
    render(<TextField label="Email" type="email" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("uses the mono font when asked", () => {
    render(<TextField label="Host" mono />);
    expect(screen.getByLabelText("Host")).toHaveClass("font-mono");
  });

  it("keeps label, hint, error and password reveal at the lg size", () => {
    render(
      <TextField
        label="Password"
        type="password"
        fieldSize="lg"
        hint="Min 12"
        error="Too short"
      />,
    );
    const input = screen.getByLabelText("Password");
    expect(input).toHaveClass("h-10");
    expect(screen.getByText("Min 12")).toBeInTheDocument();
    expect(screen.getByText("Too short")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");
  });
});
