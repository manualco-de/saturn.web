import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  it("is a radio group with the current value checked", () => {
    render(<ThemeToggle value="light" onChange={vi.fn()} />);
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Light theme" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Dark theme" })).not.toBeChecked();
  });

  it("calls onChange with the clicked value", async () => {
    const onChange = vi.fn();
    render(<ThemeToggle value="system" onChange={onChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Dark theme" }));
    expect(onChange).toHaveBeenCalledWith("dark");
  });
});
