import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DefinitionList } from "./DefinitionList";

const items = [
  { term: "Hostname", value: "example.com" },
  { term: "TXT value", value: "saturn=abc", mono: true, copyable: true },
];

describe("DefinitionList", () => {
  it("renders each term and value", () => {
    render(<DefinitionList items={items} />);
    expect(screen.getByText("Hostname")).toBeInTheDocument();
    expect(screen.getByText("example.com")).toBeInTheDocument();
    expect(screen.getByText("TXT value")).toBeInTheDocument();
    expect(screen.getByText("saturn=abc")).toBeInTheDocument();
  });

  it("offers a copy button only for copyable items", () => {
    render(<DefinitionList items={items} />);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(
      screen.getByRole("button", { name: "Copy TXT value" }),
    ).toBeInTheDocument();
  });

  it("writes the exact value to the clipboard", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.assign(navigator, { clipboard: { writeText } });
    render(<DefinitionList items={items} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy TXT value" }));
    });
    expect(writeText).toHaveBeenCalledWith("saturn=abc");
  });
});
