import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CopyButton } from "./CopyButton";

function mockClipboard(writeText: () => Promise<void>) {
  const spy = vi.fn(writeText);
  Object.assign(navigator, { clipboard: { writeText: spy } });
  return spy;
}

async function clickCopy() {
  await act(async () => {
    fireEvent.click(screen.getByRole("button"));
  });
}

describe("CopyButton", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("copies the exact text", async () => {
    const writeText = mockClipboard(() => Promise.resolve());
    render(<CopyButton text={"  line one\nline two  "} />);
    await clickCopy();
    expect(writeText).toHaveBeenCalledWith("  line one\nline two  ");
  });

  it("shows the label until clicked", () => {
    render(<CopyButton text="x" label="Copy prompt" />);
    expect(screen.getByRole("button")).toHaveTextContent("Copy prompt");
  });

  it("defaults the label to Copy", () => {
    render(<CopyButton text="x" />);
    expect(screen.getByRole("button")).toHaveTextContent("Copy");
  });

  it("shows Copied, then returns to the label after 2 seconds", async () => {
    mockClipboard(() => Promise.resolve());
    render(<CopyButton text="x" />);
    await clickCopy();
    expect(screen.getByRole("button")).toHaveTextContent("Copied");

    act(() => vi.advanceTimersByTime(1999));
    expect(screen.getByRole("button")).toHaveTextContent("Copied");
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("button")).toHaveTextContent("Copy");
    expect(screen.getByRole("button")).not.toHaveTextContent("Copied");
  });

  it("shows Copy failed when the clipboard rejects", async () => {
    mockClipboard(() => Promise.reject(new Error("denied")));
    render(<CopyButton text="x" />);
    await clickCopy();
    expect(screen.getByRole("button")).toHaveTextContent("Copy failed");

    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByRole("button")).toHaveTextContent("Copy");
    expect(screen.getByRole("button")).not.toHaveTextContent("failed");
  });
});
