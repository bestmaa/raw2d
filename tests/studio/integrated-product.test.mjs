import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));

test("public Studio route mounts the real editor instead of the obsolete placeholder", async () => {
  const main = await read("src/main.ts");
  const mount = await read("apps/studio/src/mountStudioApp.ts");

  assert.match(main, /import\("\.\.\/apps\/studio\/src\/mountStudioApp"\)/);
  assert.match(main, /mountStudioApp\(root\)/);
  assert.match(mount, /new StudioApp/);
  assert.doesNotMatch(main, /StudioPage/);
});

test("Studio exposes compact product controls and live generated code", async () => {
  const layout = await read("apps/studio/src/StudioLayout.ts");
  const toolbar = await read("apps/studio/src/StudioToolbar.ts");
  const codeDock = await read("apps/studio/src/StudioCodeDock.ts");
  const actions = await read("apps/studio/src/StudioActions.ts");

  assert.match(layout, /renderStudioCodeDock/);
  assert.match(toolbar, /button\("new-scene"/);
  assert.match(toolbar, /Arrange/);
  assert.match(codeDock, /Generated Raw2D code/);
  assert.match(codeDock, /data-action="copy-canvas-code"/);
  assert.match(layout, /Generated interactions/);
  assert.match(layout, /data-generated-interaction/);
  assert.match(actions, /querySelectorAll<HTMLButtonElement>\('\[data-action="copy-canvas-code"\]'\)/);
});

async function read(relativePath) {
  return readFile(new URL(relativePath, `file://${root}/`), "utf8");
}
