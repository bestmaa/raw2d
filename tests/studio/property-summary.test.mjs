import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

async function importPropertySummaryModule() {
  const source = readFileSync("apps/studio/src/StudioPropertySummary.ts", "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2023
    }
  }).outputText;

  return import(`data:text/javascript;base64,${Buffer.from(output).toString("base64")}`);
}

test("Studio property summary updates the matching live value", async () => {
  const module = await importPropertySummaryModule();
  const summary = { textContent: "160" };
  let selector = "";
  const root = {
    querySelector(value) {
      selector = value;
      return summary;
    }
  };

  module.syncStudioPropertySummary(root, "x", "400");

  assert.equal(selector, '[data-property-summary-id="x"]');
  assert.equal(summary.textContent, "400");
});

test("Studio property summary safely ignores rows that are not rendered", async () => {
  const module = await importPropertySummaryModule();
  const root = { querySelector: () => null };

  assert.doesNotThrow(() => module.syncStudioPropertySummary(root, "fillColor", "#ff0000"));
});

test("Studio property status updates without removing its visual marker", async () => {
  const module = await importPropertySummaryModule();
  const status = {
    innerHTML: "<i></i>Scene updated",
    querySelector: () => ({ outerHTML: "<i></i>" })
  };
  const root = { querySelector: () => status };

  module.syncStudioPropertyStatus(root, "Property updated");

  assert.equal(status.innerHTML, "<i></i>Property updated");
});
