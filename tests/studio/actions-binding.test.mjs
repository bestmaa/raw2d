import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

async function importActionsModule() {
  const factoryUrl = createModuleUrl(transpile(readFileSync("apps/studio/src/StudioObjectFactory.ts", "utf8")));
  const output = transpile(readFileSync("apps/studio/src/StudioActions.ts", "utf8"))
    .replace('from "./StudioObjectFactory";', `from "${factoryUrl}";`);
  return import(createModuleUrl(output));
}

function transpile(source) {
  return ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2023
    }
  }).outputText;
}

function createModuleUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
}

function createButton() {
  const listeners = [];
  return {
    addEventListener(type, listener) {
      if (type === "click") listeners.push(listener);
    },
    click() {
      for (const listener of listeners) listener();
    }
  };
}

test("Studio binds every visible control that shares one action", async () => {
  const module = await importActionsModule();
  const exportMenuButton = createButton();
  const codeDockButton = createButton();
  const received = [];
  const root = {
    querySelectorAll(selector) {
      return selector === '[data-action="download-canvas-code"]'
        ? [exportMenuButton, codeDockButton]
        : [];
    },
    querySelector() {
      return undefined;
    }
  };

  module.bindStudioActions({ root, onAction: (action) => received.push(action) });
  exportMenuButton.click();
  codeDockButton.click();

  assert.deepEqual(received, ["download-canvas-code", "download-canvas-code"]);
});
