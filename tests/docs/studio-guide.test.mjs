import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const toolbar = readFileSync("apps/studio/src/StudioToolbar.ts", "utf8");
const topics = readFileSync("src/pages/DocStudioInteractionTopics.ts", "utf8");
const english = readFileSync("docs/Raw2DStudioShell.md", "utf8");
const hinglish = readFileSync("docs/hi/Raw2DStudioShell.md", "utf8");
const hinglishStudioCopy = readFileSync("src/pages/DocHinglishStudioCopy.ts", "utf8");

test("Studio Guide opens the practical Studio-to-code recipe", () => {
  assert.match(toolbar, /href="\/doc#recipe-studio-code"/);
  assert.match(toolbar, />Guide</);
});

test("Studio overview describes the working editor instead of a placeholder", () => {
  for (const content of [topics, english, hinglish]) {
    assert.doesNotMatch(content, /placeholder route|future editor|UI-only shell|Editor layout shell/i);
    assert.match(content, /working visual editor|working Canvas|working visual/i);
    assert.match(content, /raw2d\.json/);
    assert.match(content, /raw2d\.ts/);
    assert.match(content, /Left, Center|Left, Center, Right/);
  }
});

test("Studio overview keeps the modular dependency boundary explicit", () => {
  for (const content of [topics, english, hinglish]) {
    assert.match(content, /apps\/studio/);
    assert.match(content, /runtime packages|raw2d packages/i);
  }
});

test("Studio guide has dedicated practical Hinglish section copy", () => {
  assert.match(hinglishStudioCopy, /Real Editor Kholein/);
  assert.match(hinglishStudioCopy, /Object body drag/);
  assert.match(hinglishStudioCopy, /connected corner handle/);
  assert.match(hinglishStudioCopy, /\.raw2d\.json project file/);
  assert.match(hinglishStudioCopy, /Download \.ts/);
  assert.match(hinglishStudioCopy, /plugin nahi hai/);
});
