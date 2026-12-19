import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./Switch";

describe("Switch", () => {
  it("is found by role and label, with aria-checked following checked", () => {
    const { rerender } = render(
      <Switch label="Enable" checked={false} onCheckedChange={vi.fn()} />,
    );
    expect(screen.getByRole("switch", { name: "Enable" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
    rerender(<Switch label="Enable" checked onCheckedChange={vi.fn()} />);
    expect(screen.getByRole("switch", { name: "Enable" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("keeps the accessible name when the label is hidden", () => {
    render(
      <Switch label="Enable" hideLabel checked onCheckedChange={vi.fn()} />,
    );
    expect(screen.getByRole("switch", { name: "Enable" })).toBeInTheDocument();
    expect(screen.queryByText("Enable")).not.toBeInTheDocument();
  });

  it("calls onCheckedChange with the opposite value on click", () => {
    const onCheckedChange = vi.fn();
    render(
      <Switch
        label="Enable"
        checked={false}
        onCheckedChange={onCheckedChange}
      />,
    );
    fireEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("calls onCheckedChange with the opposite value on Space", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Enable" checked onCheckedChange={onCheckedChange} />);
    screen.getByRole("switch").focus();
    await userEvent.keyboard(" ");
    expect(onCheckedChange).toHaveBeenCalledWith(false);
  });

  it("does not call onCheckedChange when disabled", async () => {
    const onCheckedChange = vi.fn();
    render(
      <Switch
        label="Enable"
        checked
        disabled
        onCheckedChange={onCheckedChange}
      />,
    );
    await userEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});
