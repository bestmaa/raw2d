import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("React Fiber boundary docs explain the advanced host toolkit", async () => {
  const [english, hinglish, readme] = await Promise.all([
    readFile("docs/ReactFiberBoundary.md", "utf8"),
    readFile("docs/hi/ReactFiberBoundary.md", "utf8"),
    readFile("packages/react-fiber/README.md", "utf8")
  ]);

  for (const content of [english, hinglish, readme]) {
    assert.match(content, /raw2d-react-fiber/);
    assert.match(content, /raw2d-core/);
    assert.match(content, /raw2d-webgl/);
  }

  assert.match(readme, /not the beginner JSX package/);
  assert.match(readme, /no external `react-reconciler` dependency/);
  assert.match(readme, /host config helpers/);
});
