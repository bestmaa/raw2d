import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));

test("Hinglish docs use natural UI labels and avoid mixed Hindi verbs", async () => {
  const i18nSource = await readText("src/pages/DocI18n.ts");
  const hinglishSource = await readText("src/pages/DocHinglish.ts");
  const focusedSource = await readText("src/pages/DocFocusedExample.ts");

  assert.match(i18nSource, /Docs me search karein/);
  assert.match(i18nSource, /Code dekhein/);
  assert.match(focusedSource, /Chhota code/);
  assert.match(hinglishSource, /\?\? section\.body/);
  assert.doesNotMatch(hinglishSource, /ka practical flow yahan hai/);
  assert.doesNotMatch(hinglishSource, /करें|करे|Why Use करें|Use करें/);
});

test("Hinglish docs sidebar beginner group uses polished copy", async () => {
  const topicsSource = await readText("src/pages/DocTopics.ts");

  assert.match(topicsSource, /Yahan Se Shuru Karein/);
  assert.match(topicsSource, /pehla render/);
  assert.doesNotMatch(topicsSource, /Yahan Se Start/);
});

test("core beginner Hinglish markdown avoids awkward mixed copy", async () => {
  const paths = [
    "docs/hi/StartHere.md",
    "docs/hi/GettingStarted.md",
    "docs/hi/Canvas.md",
    "docs/hi/WebGLWhenNeeded.md",
    "docs/hi/ReactAdapterVsFiber.md",
    "docs/hi/Raw2DMCPBeginner.md",
    "docs/hi/PublicBetaHardeningPlan.md",
    "docs/hi/V1ReleaseChecklist.md",
    "docs/hi/V1BugBashReport.md",
    "docs/hi/NpmPublishChecklist.md",
    "docs/hi/APIFreezeChecklist.md",
    "docs/hi/DocsDeployChecklist.md",
    "docs/hi/CDNVerificationChecklist.md"
  ];

  for (const path of paths) {
    const content = await readText(path);
    assert.doesNotMatch(content, /Why Use करें|Use करें|samajhna easy|good|required nahi/);
    assert.doesNotMatch(content, /Pehle .* use karo|wait karo|add karna nahi hai/);
  }
});

test("Hinglish interactive release checklists use release-specific copy", async () => {
  const hinglishSource = await readText("src/pages/DocHinglishReleaseCopy.ts");

  for (const topicId of [
    "v1-release-checklist",
    "v1-bug-bash-report",
    "npm-publish-checklist",
    "api-freeze-checklist",
    "docs-deploy-checklist",
    "cdn-verification-checklist"
  ]) {
    assert.match(hinglishSource, new RegExp(topicId));
  }

  assert.match(hinglishSource, /release gate/);
  assert.match(hinglishSource, /package version parity/);
});

test("Studio Hinglish markdown uses polished app copy", async () => {
  const paths = [
    "docs/hi/Raw2DStudioBoundary.md",
    "docs/hi/Raw2DStudioInteraction.md",
    "docs/hi/Raw2DStudioPanels.md",
    "docs/hi/Raw2DStudioSceneFormat.md",
    "docs/hi/Raw2DStudioScope.md",
    "docs/hi/Raw2DStudioShell.md",
    "docs/hi/Raw2DStudioTools.md"
  ];

  for (const path of paths) {
    const content = await readText(path);
    assert.match(content, /Studio/);
    assert.doesNotMatch(content, /future visual editor|Current Studio app|later package|debug karna easy|directly draw/);
    assert.doesNotMatch(content, /Yeh core|separate app ke roop me start|Tools directly/);
  }
});

async function readText(path) {
  return readFile(new URL(path, `file://${root}`), "utf8");
}
