import { ESLint } from "eslint";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const repoRoot = resolve(import.meta.dirname, "../../../..");

const lintMessages = async (filePath: string) => {
  const eslint = new ESLint({ cwd: repoRoot });
  const results = await eslint.lintText(
    "export const load = () => fetch('/x');\n",
    {
      filePath,
    },
  );
  return results
    .flatMap((result) => result.messages)
    .map((message) => message.ruleId);
};

describe("fetch ban", () => {
  it("reports fetch outside the API client", async () => {
    expect(await lintMessages("apps/site/src/home/load.ts")).toContain(
      "no-restricted-globals",
    );
  });

  it("allows fetch inside the API client", async () => {
    expect(await lintMessages("apps/site/src/api/client.ts")).not.toContain(
      "no-restricted-globals",
    );
  });
});
