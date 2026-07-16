import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));

test("docs present practical product paths and visible code", async () => {
  const quickStart = await read("src/pages/DocQuickStart.ts");
  const codeBlock = await read("src/pages/DocCodeBlock.ts");
  const page = await read("src/pages/DocPage.ts");

  assert.match(quickStart, /Build your first scene/);
  assert.match(quickStart, /Create visually in Studio/);
  assert.match(quickStart, /Use Raw2D with React/);
  assert.match(codeBlock, /details\.open = true/);
  assert.match(page, /doc-section-step/);
});

test("docs navigation collapses large groups and links product surfaces", async () => {
  const sidebar = await read("src/pages/DocSidebar.ts");

  assert.match(sidebar, /createElement\("details"\)/);
  assert.match(sidebar, /activeTopicId/);
  assert.match(sidebar, /href="\/studio"/);
  assert.match(sidebar, /href="\/examples\/"/);
});

async function read(relativePath) {
  return readFile(new URL(relativePath, `file://${root}/`), "utf8");
}
