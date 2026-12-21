import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("is found by role and label text", () => {
    render(<Checkbox label="I agree" />);
    expect(
      screen.getByRole("checkbox", { name: "I agree" }),
    ).toBeInTheDocument();
  });

  it("calls onChange when clicked", () => {
    const onChange = vi.fn();
    render(<Checkbox label="I agree" onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("marks the checkbox invalid and describes it with the error", () => {
    render(<Checkbox label="I agree" error="You must agree" />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-invalid", "true");
    expect(checkbox).toHaveAccessibleDescription("You must agree");
  });

  it("describes the checkbox with the hint and the error", () => {
    render(<Checkbox label="I agree" hint="Required" error="Missing" />);
    expect(screen.getByRole("checkbox")).toHaveAccessibleDescription(
      "Required Missing",
    );
  });

  it("is valid and has no description without hint or error", () => {
    render(<Checkbox label="I agree" />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toHaveAttribute("aria-invalid");
    expect(checkbox).not.toHaveAttribute("aria-describedby");
  });

  it("can hold a link in its label", () => {
    render(<Checkbox label={<a href="/terms">Terms</a>} />);
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      "/terms",
    );
    expect(screen.getByRole("checkbox", { name: "Terms" })).toBeInTheDocument();
  });

  it("forwards the ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Checkbox label="I agree" ref={ref} />);
    expect(ref.current).toBe(screen.getByRole("checkbox"));
  });
});
