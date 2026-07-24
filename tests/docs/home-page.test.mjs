import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const main = readFileSync("src/main.ts", "utf8");
const page = readFileSync("src/pages/HomePage.ts", "utf8");
const demo = readFileSync("src/pages/HomeDemo.ts", "utf8");
const theme = readFileSync("src/pages/HomeTheme.ts", "utf8");
const styles = readFileSync("src/home.css", "utf8");

test("home route presents Raw2D's transparent modular identity", () => {
  assert.match(main, /renderHomePage/);
  assert.match(page, /pipeline in your hands/);
  assert.match(page, /Canvas-first · WebGL2-ready · TypeScript/);
  assert.match(page, /raw2d-core/);
  assert.match(page, /raw2d-canvas/);
  assert.match(page, /raw2d-webgl/);
  assert.match(page, /raw2d-react/);
});

test("home page provides practical product paths", () => {
  assert.match(page, /href="\/studio"/);
  assert.match(page, /href="\/doc"/);
  assert.match(page, /href="\/benchmark"/);
  assert.match(page, /npm install raw2d/);
  assert.match(page, /data-copy-install/);
  assert.match(page, /JSON to reopen the design/);
  assert.match(page, /runnable TypeScript/);
});

test("home demo renders with Raw2D and supports text alignment", () => {
  assert.match(demo, /new Canvas/);
  assert.match(demo, /new Text2D/);
  assert.match(demo, /baseline: "middle"/);
  assert.match(demo, /origin: alignment/);
  assert.match(demo, /navigator\.clipboard\.writeText\("npm install raw2d"\)/);
  assert.match(demo, /data-home-align/);
  assert.match(styles, /@media \(max-width: 680px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});

test("home page uses the Codex palette with persistent dark and light themes", () => {
  assert.match(page, /data-home-theme="dark"/);
  assert.match(page, /data-home-theme="light"/);
  assert.match(theme, /prefers-color-scheme: light/);
  assert.match(theme, /localStorage\.setItem/);
  assert.match(theme, /meta\[name="theme-color"\]/);
  assert.match(styles, /--home-accent: #0169cc/);
  assert.match(styles, /--home-background: #111111/);
  assert.match(styles, /--home-foreground: #fcfcfc/);
  assert.match(styles, /--home-background: #ffffff/);
  assert.match(styles, /--home-foreground: #0d0d0d/);
  assert.match(styles, /font-size: 20px/);
});
