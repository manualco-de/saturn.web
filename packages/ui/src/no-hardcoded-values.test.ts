import { describe, expect, it } from "vitest";
import { hasHardcodedValue } from "./hardcoded-values";

const sources = import.meta.glob(
  [
    "./components/**/*.{ts,tsx}",
    "../../../apps/site/src/**/*.{ts,tsx}",
    "!../../../apps/site/src/api/schema.d.ts",
  ],
  { eager: true, query: "?raw", import: "default" },
) as Record<string, string>;

describe("hasHardcodedValue", () => {
  it.each(["#fff", "rgb(0,0,0)", "hsl(10 20% 30%)", "p-[13px]", "bg-[red]"])(
    "flags %s",
    (value) => {
      expect(hasHardcodedValue(`className="${value}"`)).toBe(true);
    },
  );

  it.each(["p-4", "bg-surface text-danger", "const items = list[0];"])(
    "ignores %s",
    (value) => {
      expect(hasHardcodedValue(value)).toBe(false);
    },
  );
});

describe("source files", () => {
  it.each(Object.entries(sources))(
    "%s has no hard-coded values",
    (_, source) => {
      expect(hasHardcodedValue(source)).toBe(false);
    },
  );
});
