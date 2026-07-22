import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const files = [
  "vite.config.ts",
  "vite.docs.config.ts",
  "packages/raw2d/vite.config.ts",
  "scripts/audit-doc-links.mjs"
];

test("build and docs tools resolve file URLs portably", () => {
  for (const file of files) {
    const source = readFileSync(file, "utf8");

    assert.match(source, /fileURLToPath/);
    assert.doesNotMatch(source, /import\.meta\.url\)\.pathname/);
  }
});
