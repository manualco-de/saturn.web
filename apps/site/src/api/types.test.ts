import { expectTypeOf, it } from "vitest";
import type { Target } from "./types";

it("types a target's verification record as TXT", () => {
  expectTypeOf<Target["verification"]["record_type"]>().toEqualTypeOf<"TXT">();
});
