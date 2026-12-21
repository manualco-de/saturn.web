import type { Grade } from "../types";

export function gradeLabel(grade: Grade, score: number): string {
  return `Grade ${grade}, ${score} out of 100`;
}
