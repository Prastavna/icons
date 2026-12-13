import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, test } from "vite-plus/test";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
  exports: Record<string, unknown>;
};

const categories = readdirSync(new URL("../src/icons", import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

describe("package exports", () => {
  test("every icon category has a subpath export", () => {
    for (const category of categories) {
      expect(pkg.exports[`./${category}`], category).toBeTruthy();
    }
  });

  test("every subpath points at typed ESM", () => {
    for (const [subpath, target] of Object.entries(pkg.exports)) {
      if (subpath === "./package.json") continue;
      expect(target, subpath).toMatchObject({
        types: expect.stringMatching(/^\.\/dist\/.+\.d\.mts$/),
        default: expect.stringMatching(/^\.\/dist\/.+\.mjs$/),
      });
    }
  });

  test("the package is side-effect free", () => {
    expect(
      (
        JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
          sideEffects?: boolean;
        }
      ).sideEffects,
    ).toBe(false);
  });
});
