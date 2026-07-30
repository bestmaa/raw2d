import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

async function importCodeDockModule() {
  const source = readFileSync("apps/studio/src/StudioCodeDock.ts", "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2023 }
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(output).toString("base64")}`);
}

test("Studio code dock switches between full and selected object code", async () => {
  const { renderStudioCodeDock } = await importCodeDockModule();
  const fullCode = renderStudioCodeDock({
    code: "const scene = new Scene();",
    mode: "scene",
    selectionAvailable: true
  });
  const selectedCode = renderStudioCodeDock({
    code: "const object1 = new Circle({ radius: 40 });",
    mode: "selection",
    selectionAvailable: true
  });

  assert.match(fullCode, /data-action="show-full-code" aria-pressed="true"/);
  assert.match(fullCode, /data-action="show-selected-code" aria-pressed="false"/);
  assert.match(fullCode, /data-action="download-canvas-code"/);
  assert.match(selectedCode, /data-action="show-full-code" aria-pressed="false"/);
  assert.match(selectedCode, /data-action="show-selected-code" aria-pressed="true"/);
  assert.match(selectedCode, /data-action="copy-selected-code"/);
  assert.match(selectedCode, /new Circle/);
  assert.doesNotMatch(selectedCode, /download-canvas-code/);
});

test("Studio code dock disables selected view without a selection", async () => {
  const { renderStudioCodeDock } = await importCodeDockModule();
  const html = renderStudioCodeDock({
    code: "const scene = new Scene();",
    mode: "scene",
    selectionAvailable: false
  });

  assert.match(html, /data-action="show-selected-code" aria-pressed="false" disabled/);
});
