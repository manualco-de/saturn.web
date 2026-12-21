import { describe, expect, it } from "vitest";
import { formatDate, formatDateTime } from "./formatDate";

describe("formatDate", () => {
  it("formats the UTC date day first", () => {
    expect(formatDate("2026-12-19T23:30:00Z")).toBe("19/12/2026");
  });

  it("adds the UTC time for a date with time", () => {
    expect(formatDateTime("2026-12-19T09:05:00Z")).toBe("19/12/2026, 09:05:00");
  });
});
