import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";
import ts from "typescript";

test("Studio inspector exposes independent Move and Resize checkboxes", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "raw2d-studio-inspector-"));
  t.after(async () => rm(directory, { recursive: true, force: true }));
  await transpileFile("apps/studio/src/StudioSceneGraph.ts", join(directory, "StudioSceneGraph.js"));
  await transpileFile("apps/studio/src/StudioInspector.ts", join(directory, "StudioInspector.js"), {
    "./StudioSceneGraph": "./StudioSceneGraph.js"
  });
  const module = await import(pathToFileURL(join(directory, "StudioInspector.js")).href);
  const scene = {
    version: 1,
    name: "Inspector Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    assets: [],
    objects: [{
      id: "rect-1",
      type: "rect",
      name: "Card",
      x: 10,
      y: 20,
      width: 120,
      height: 80,
      interaction: { movable: false, resizable: true }
    }]
  };
  const model = module.createStudioInspectorModel(scene, "Canvas", { selectedObjectId: "rect-1" });

  assert.deepEqual(
    model.propertyFields.slice(0, 2).map((field) => ({ id: field.id, type: field.inputType, value: field.value })),
    [
      { id: "moveEnabled", type: "checkbox", value: "false" },
      { id: "resizeEnabled", type: "checkbox", value: "true" }
    ]
  );
  assert.equal(model.properties.find((row) => row.id === "moveEnabled")?.value, "Off");
  assert.equal(model.properties.find((row) => row.id === "resizeEnabled")?.value, "On");
});

async function transpileFile(sourcePath, outputPath, replacements = {}) {
  const source = await readFile(sourcePath, "utf8");
  let output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;

  for (const [from, to] of Object.entries(replacements)) {
    output = output.replaceAll(`from "${from}";`, `from "${to}";`);
  }

  await writeFile(outputPath, output);
}
