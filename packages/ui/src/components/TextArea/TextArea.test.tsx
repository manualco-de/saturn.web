import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { TextArea } from "./TextArea";

describe("TextArea", () => {
  it("is found by its label text", () => {
    render(<TextArea label="Message" />);
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("calls onChange when typing", () => {
    const onChange = vi.fn();
    render(<TextArea label="Message" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "hello" },
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("forwards the ref to the element", () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<TextArea label="Message" ref={ref} />);
    expect(ref.current).toBe(screen.getByLabelText("Message"));
  });

  it("sets the number of rows", () => {
    render(<TextArea label="Message" rows={8} />);
    expect(screen.getByLabelText("Message")).toHaveAttribute("rows", "8");
  });

  it("marks the field invalid and describes it with hint and error", () => {
    render(<TextArea label="Message" hint="Be brief" error="Required" />);
    const field = screen.getByLabelText("Message");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Be brief Required");
  });
});
