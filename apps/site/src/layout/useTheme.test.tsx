import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { applyStoredTheme, useTheme } from "./useTheme";

const root = document.documentElement;

afterEach(() => {
  localStorage.clear();
  delete root.dataset.theme;
});

describe("useTheme", () => {
  it("defaults to system with no attribute", () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe("system");
    expect(root.dataset.theme).toBeUndefined();
  });

  it("stores the choice and sets data-theme", () => {
    const { result } = renderHook(() => useTheme());
    act(() => result.current.chooseTheme("dark"));

    expect(result.current.theme).toBe("dark");
    expect(localStorage.getItem("saturn-theme")).toBe("dark");
    expect(root.dataset.theme).toBe("dark");
  });

  it("removes the attribute when system is chosen", () => {
    const { result } = renderHook(() => useTheme());
    act(() => result.current.chooseTheme("light"));
    act(() => result.current.chooseTheme("system"));

    expect(localStorage.getItem("saturn-theme")).toBe("system");
    expect(root.dataset.theme).toBeUndefined();
  });

  it("applies the stored choice before rendering", () => {
    localStorage.setItem("saturn-theme", "light");
    applyStoredTheme();
    expect(root.dataset.theme).toBe("light");
  });

  it("ignores an unknown stored value", () => {
    localStorage.setItem("saturn-theme", "purple");
    applyStoredTheme();
    expect(root.dataset.theme).toBeUndefined();
  });
});
