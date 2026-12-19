import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const readRepoFile = (name: string) =>
  readFileSync(join(import.meta.dirname, name), "utf8");

const stages = readRepoFile("Dockerfile")
  .split(/^(?=FROM )/m)
  .filter((stage) => stage.startsWith("FROM "));
const [buildStage = "", finalStage = ""] = stages;

describe("web Dockerfile", () => {
  it("has a build stage and a final stage", () => {
    expect(stages).toHaveLength(2);
  });

  it("builds the site on Node 24", () => {
    expect(buildStage).toMatch(/^FROM node:24\S* AS build/);
    expect(buildStage).toContain("npm ci");
    expect(buildStage).toContain("npm run build --workspace site");
  });

  it("copies only the built site into the final stage", () => {
    const copies = finalStage.match(/^COPY .*$/gm) ?? [];
    expect(copies).toEqual(["COPY --from=build /app/apps/site/dist /dist"]);
  });

  it("has no Node runtime in the final stage", () => {
    expect(finalStage).toMatch(/^FROM alpine:/);
    expect(finalStage).not.toMatch(/node|npm/i);
  });

  it("replaces the contents of /srv/web and exits", () => {
    expect(finalStage).toContain("find /srv/web -mindepth 1 -delete");
    expect(finalStage).toContain("cp -a /dist/. /srv/web/");
  });
});

describe(".dockerignore", () => {
  const lines = readRepoFile(".dockerignore").split("\n");

  it.each(["node_modules", ".git", ".env*", "storybook-static"])(
    "excludes %s",
    (entry) => {
      expect(lines).toContain(entry);
    },
  );
});
