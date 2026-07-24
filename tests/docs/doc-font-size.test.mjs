import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const control = readFileSync("src/pages/DocFontSize.ts", "utf8");
const sidebar = readFileSync("src/pages/DocSidebar.ts", "utf8");
const styles = readFileSync("src/doc-reading-controls.css", "utf8");

test("docs expose persistent font size controls beside the theme control", () => {
  assert.match(control, /raw2d-doc-font-size/);
  assert.match(control, /Decrease docs font size/);
  assert.match(control, /Increase docs font size/);
  assert.match(control, /return "comfortable"/);
  assert.match(sidebar, /createDocFontSizeControl/);
  assert.match(sidebar, /doc-top-controls/);
});

test("docs font sizes and pager use readable responsive layout tokens", () => {
  assert.match(styles, /--doc-body-font-size: 17px/);
  assert.match(styles, /data-doc-font-size="large"/);
  assert.match(styles, /\.doc-pager-progress\s*{[^}]*grid-column: 1 \/ -1/s);
  assert.match(styles, /\.doc-pager-button\.is-next\s*{[^}]*grid-column: 2/s);
  assert.match(styles, /@media \(max-width: 640px\)/);
  assert.match(styles, /\.doc-nav\s*{[^}]*overflow-y: auto/s);
});
