import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Vitest runs from the repository root.
const tokensCss = readFileSync("packages/ui/src/tokens/tokens.css", "utf8");

type Theme = "light" | "dark";

const themes: Theme[] = ["light", "dark"];

function readToken(name: string, theme: Theme): string {
  const declaration = new RegExp(
    `--color-${name}:\\s*(?:light-dark\\(\\s*(#\\w+)\\s*,\\s*(#\\w+)\\s*\\)|(#\\w+));`,
  ).exec(tokensCss);
  const [, light, dark, fixed] = declaration ?? [];
  const value = fixed ?? (theme === "light" ? light : dark);
  if (!value) throw new Error(`Token ${name} is not defined`);
  return value;
}

function luminance(hex: string): number {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: string, background: string): number {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const textPairs: [string, string][] = [
  ["content", "canvas"],
  ["content", "surface"],
  ["content-muted", "canvas"],
  ["content-muted", "surface"],
  ["primary-content", "primary"],
  ["link", "canvas"],
  ["link", "surface"],
  ["content", "surface-subtle"],
  ["content-muted", "surface-subtle"],
  ["link", "surface-subtle"],
  ["link", "primary-subtle"],
  ["primary-content", "primary-hover"],
  ["content", "surface-strong"],
  ["content-muted", "surface-strong"],
  ...["success", "warning", "danger", "info"].map((tone): [string, string] => [
    tone,
    `${tone}-subtle`,
  ]),
  ...["success", "warning", "danger", "info"].map((tone): [string, string] => [
    "content",
    `${tone}-subtle`,
  ]),
];

const statusColours = [
  "success",
  "warning",
  "danger",
  "info",
  "severity-critical",
  "severity-high",
  "severity-medium",
  "severity-low",
  "severity-info",
  "grade-a",
  "grade-b",
  "grade-c",
  "grade-d",
  "grade-e",
  "grade-f",
];

const surfaces = ["canvas", "surface"];

const uiPairs: [string, string][] = [
  ["focus-ring", "canvas"],
  ["focus-ring", "surface"],
  ["border-strong", "canvas"],
  ["border-strong", "surface"],
  ...statusColours.flatMap((colour): [string, string][] =>
    surfaces.map((surface) => [colour, surface]),
  ),
];

describe.each(themes)("%s theme contrast", (theme) => {
  it.each(textPairs)("%s on %s is at least 4.5:1", (foreground, background) => {
    expect(
      contrast(readToken(foreground, theme), readToken(background, theme)),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it.each(uiPairs)("%s on %s is at least 3:1", (foreground, background) => {
    expect(
      contrast(readToken(foreground, theme), readToken(background, theme)),
    ).toBeGreaterThanOrEqual(3);
  });
});

describe("brand tokens", () => {
  it("uses the brand primary in both themes", () => {
    themes.forEach((theme) =>
      expect(readToken("primary", theme)).toBe("#235ca6"),
    );
  });

  it("uses the editor grey as the dark background", () => {
    expect(readToken("canvas", "dark")).toBe("#1e1e1e");
  });
});
