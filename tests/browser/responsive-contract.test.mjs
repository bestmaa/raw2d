import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("phone layouts keep navigation, Studio actions, and canvases usable", async () => {
  const [home, examples, studio, fixture, reactExample, reactCanvas] = await Promise.all([
    readFile("src/home.css", "utf8"),
    readFile("examples/shared/example.css", "utf8"),
    readFile("apps/studio/src/responsive.css", "utf8"),
    readFile("tests/fixtures/responsive-audit.html", "utf8"),
    readFile("examples/react-basic/main.ts", "utf8"),
    readFile("packages/react/src/Raw2DCanvas.ts", "utf8")
  ]);

  assert.match(home, /@media \(max-width: 680px\)[\s\S]*?\.home-nav\s*\{[^}]*display:\s*flex/);
  assert.match(home, /\.home-nav\s*\{[^}]*overflow-x:\s*auto/);
  assert.doesNotMatch(home, /@media \(max-width: 680px\)[\s\S]*?\.home-nav\s*\{\s*display:\s*none/);

  assert.match(studio, /@media \(max-width: 560px\)[\s\S]*?\.studio-topbar\s*\{[^}]*display:\s*grid/);
  assert.match(studio, /\.studio-primary-actions\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(studio, /\.studio-primary-actions button\s*\{[^}]*min-height:\s*40px/);

  assert.match(examples, /\.example-runtime canvas\s*\{[^}]*width:\s*100%[^}]*height:\s*auto/);
  assert.match(reactExample, /style:\s*\{\s*height:\s*"auto",\s*width:\s*"100%"\s*\}/);
  assert.match(reactCanvas, /applyCanvasDisplaySize\(canvas, props\.style\)/);
  assert.match(fixture, /width:\s*390px/);
  assert.match(fixture, /height:\s*844px/);
});
