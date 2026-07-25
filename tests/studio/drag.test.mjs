import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";
import ts from "typescript";

async function importDragModule(t) {
  const directory = await mkdtemp(join(tmpdir(), "raw2d-studio-drag-"));
  t.after(async () => rm(directory, { recursive: true, force: true }));
  await writeTranspiledModule("apps/studio/src/StudioLineResize.ts", join(directory, "StudioLineResize.js"));
  await writeTranspiledModule("apps/studio/src/StudioTextResize.ts", join(directory, "StudioTextResize.js"));
  await writeTranspiledModule("apps/studio/src/StudioSceneGraph.ts", join(directory, "StudioSceneGraph.js"));
  await writeTranspiledModule("apps/studio/src/StudioObjectBounds.ts", join(directory, "StudioObjectBounds.js"), {
    "./StudioLineResize": "./StudioLineResize.js",
    "./StudioTextResize": "./StudioTextResize.js"
  });
  await writeTranspiledModule("apps/studio/src/StudioDrag.ts", join(directory, "StudioDrag.js"), {
    "./StudioSceneGraph": "./StudioSceneGraph.js",
    "./StudioObjectBounds": "./StudioObjectBounds.js"
  });
  return import(pathToFileURL(join(directory, "StudioDrag.js")).href);
}

async function writeTranspiledModule(sourcePath, outputPath, replacements = {}) {
  const source = await readFile(sourcePath, "utf8");
  let output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022
    }
  }).outputText;

  for (const [from, to] of Object.entries(replacements)) {
    output = output.replaceAll(`from "${from}";`, `from "${to}";`);
  }

  await writeFile(outputPath, output);
}

function createScene() {
  return {
    version: 1,
    name: "Drag Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: [
      { id: "rect-1", type: "rect", name: "Rect 1", x: 10, y: 20, width: 100, height: 80 },
      { id: "circle-1", type: "circle", name: "Circle 1", x: 60, y: 60, radius: 30 }
    ]
  };
}

test("Studio drag starts from the topmost object under the pointer", async (t) => {
  const module = await importDragModule(t);
  const dragStart = module.startStudioDrag(createScene(), undefined, { x: 60, y: 60 });

  assert.equal(dragStart?.selectedObjectId, "circle-1");
  assert.equal(dragStart?.session.objectId, "circle-1");
});

test("Studio drag moves selected object without mutating the source scene", async (t) => {
  const module = await importDragModule(t);
  const scene = createScene();
  const dragStart = module.startStudioDrag(scene, "rect-1", { x: 20, y: 30 });

  assert.ok(dragStart);

  const nextScene = module.moveStudioObject({
    scene,
    session: dragStart.session,
    pointer: { x: 44, y: 51 }
  });

  assert.equal(scene.objects[0].x, 10);
  assert.equal(scene.objects[0].y, 20);
  assert.equal(nextScene.objects[0].x, 34);
  assert.equal(nextScene.objects[0].y, 41);
  assert.equal(nextScene.objects[1], scene.objects[1]);
});

test("Studio drag does not start when the selected object is missed", async (t) => {
  const module = await importDragModule(t);
  const dragStart = module.startStudioDrag(createScene(), "rect-1", { x: 300, y: 300 });

  assert.equal(dragStart, undefined);
});

test("Studio drag hits center and right aligned text inside visible bounds", async (t) => {
  const module = await importDragModule(t);
  const scene = {
    ...createScene(),
    objects: [
      { id: "text-center", type: "text2d", name: "Centered", x: 160, y: 220, text: "Raw2D Text", font: "32px sans-serif", align: "center" },
      { id: "text-right", type: "text2d", name: "Right", x: 500, y: 300, text: "Right", font: "32px sans-serif", align: "right" }
    ]
  };

  assert.equal(module.pickStudioObjectId(scene, { x: 160, y: 236 }), "text-center");
  assert.equal(module.pickStudioObjectId(scene, { x: 490, y: 316 }), "text-right");
  assert.equal(module.pickStudioObjectId(scene, { x: 520, y: 316 }), undefined);
});

test("Studio move switch blocks drag start and defensive movement", async (t) => {
  const module = await importDragModule(t);
  const scene = createScene();
  scene.objects[0] = { ...scene.objects[0], interaction: { movable: false, resizable: true } };

  assert.equal(module.startStudioDrag(scene, "rect-1", { x: 20, y: 30 }), undefined);
  const nextScene = module.moveStudioObject({
    scene,
    session: { objectId: "rect-1", startPointer: { x: 20, y: 30 }, startObject: { x: 10, y: 20 } },
    pointer: { x: 80, y: 90 }
  });
  assert.equal(nextScene.objects[0].x, 10);
  assert.equal(nextScene.objects[0].y, 20);
});
