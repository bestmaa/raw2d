import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const html = readFileSync("examples/react-basic/index.html", "utf8");
const source = readFileSync("examples/react-basic/main.ts", "utf8");

test("React example uses shared example layout", () => {
  assert.match(html, /shared\/example\.css/);
  assert.match(html, /React Bridge/);
  assert.match(html, /raw2d-react/);
  assert.doesNotMatch(html, /raw2d-stats/);
});

test("React example renders Raw2D components through raw2d-react", () => {
  assert.match(source, /createRoot/);
  assert.match(source, /ReactExample/);
  assert.match(source, /Raw2DCanvas/);
  assert.match(source, /RawRect/);
  assert.match(source, /RawCircle/);
  assert.match(source, /RawSprite/);
  assert.match(source, /RawText2D/);
});

test("React example documents install flow and prop updates", () => {
  assert.match(source, /npm install raw2d raw2d-react react react-dom/);
  assert.match(source, /toggle-layout/);
  assert.match(source, /reset-layout/);
  assert.match(source, /compact: \$\{compact/);
});

test("React example switches Canvas and WebGL with explicit fallback status", () => {
  assert.match(source, /Raw2DReactRendererKind/);
  assert.match(source, /requestedRenderer/);
  assert.match(source, /activeRenderer/);
  assert.match(source, /onReady: handleReady/);
  assert.match(source, /createRendererButton\("Canvas", "canvas"/);
  assert.match(source, /createRendererButton\("WebGL2", "webgl"/);
  assert.match(source, /WebGL2 falls back to Canvas when unavailable/);
  assert.match(html, /All examples/);
  assert.match(html, /React guide/);
});
