import type { ThemeValue } from "@saturn/ui";
import { useState } from "react";

const STORAGE_KEY = "saturn-theme";
const THEMES: readonly ThemeValue[] = ["system", "light", "dark"];

function readStoredTheme(): ThemeValue {
  const stored = localStorage.getItem(STORAGE_KEY);
  return THEMES.find((theme) => theme === stored) ?? "system";
}

// "system" has no attribute so the tokens follow prefers-color-scheme.
function applyTheme(theme: ThemeValue) {
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

export const applyStoredTheme = () => applyTheme(readStoredTheme());

export function useTheme() {
  const [theme, setTheme] = useState(readStoredTheme);

  const chooseTheme = (next: ThemeValue) => {
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
    setTheme(next);
  };

  return { theme, chooseTheme };
}
