import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = process.cwd();

function read(filePath) {
  return fs.readFileSync(path.join(root, filePath), "utf8");
}

test("React package docs explain install, primitives, sprite, and boundary", () => {
  const docs = [
    read("docs/Raw2DReactPackage.md"),
    read("docs/hi/Raw2DReactPackage.md"),
    read("packages/react/README.md")
  ];

  for (const content of docs) {
    assert.match(content, /raw2d-react/);
    assert.match(content, /Raw2DCanvas/);
    assert.match(content, /RawRect/);
    assert.match(content, /RawSprite/);
  }
});

test("React package docs are registered in the docs page", () => {
  const topics = read("src/pages/DocReactTopics.ts");

  assert.match(topics, /react-package/);
  assert.match(topics, /npm install raw2d raw2d-react react react-dom/);
  assert.match(topics, /Responsive Canvas/);
  assert.match(topics, /style=\{\{ width: "100%", height: "auto" \}\}/);
  assert.match(topics, /<RawRect/);
  const hinglish = read("src/pages/DocHinglish.ts");
  assert.match(hinglish, /Responsive Canvas/);
  assert.match(hinglish, /bina stretch kiye/);
});

test("React package guidance reports renderer fallback and separates the advanced host boundary", () => {
  const readme = read("packages/react/README.md");
  const fiberReadme = read("packages/react-fiber/README.md");
  const reactPackage = JSON.parse(read("packages/react/package.json"));
  const fiberPackage = JSON.parse(read("packages/react-fiber/package.json"));

  assert.match(readme, /onReady/);
  assert.match(readme, /Canvas fallback/);
  assert.match(readme, /does not currently mount JSX/);
  assert.match(fiberReadme, /not the beginner JSX package/);
  assert.doesNotMatch(reactPackage.description, /scaffold/i);
  assert.doesNotMatch(fiberPackage.description, /scaffold/i);
});
