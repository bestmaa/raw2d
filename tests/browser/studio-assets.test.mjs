import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { getAvailableBrowserTestPort } from "./browser-test-port.mjs";

const studioRoot = fileURLToPath(new URL("../../apps/studio/", import.meta.url));
const viteBin = fileURLToPath(new URL("../../node_modules/vite/bin/vite.js", import.meta.url));
const port = await getAvailableBrowserTestPort();
const baseUrl = `http://127.0.0.1:${port}`;

test("Studio asset workflow loads import, Sprite binding, save, and reload warning wiring", async (t) => {
  const server = startStudioServer();

  t.after(async () => {
    await stopServer(server.process);
  });

  await waitForServer(server);

  const html = await fetchText("/studio/");
  assert.match(html, /studio-root/);

  const layout = await fetchText("/studio/src/StudioLayout.ts");
  assert.match(layout, /renderStudioAssetPanel/);
  assert.match(layout, /<summary>Assets<\/summary>/);

  const panel = await fetchText("/studio/src/StudioAssetPanel.ts");
  assert.match(panel, /data-asset-action="import"/);
  assert.match(panel, /data-asset-action="bind"/);
  assert.match(panel, /data-asset-action="select"/);
  assert.match(panel, /data-asset-preview/);

  const importModule = await fetchText("/studio/src/StudioAssetImport.ts");
  assert.match(importModule, /createStudioImageAssetInputFromFile/);
  assert.match(importModule, /createObjectURL/);
  assert.match(importModule, /mimeType/);
  assert.match(importModule, /naturalWidth/);
  assert.match(importModule, /naturalHeight/);

  const bindings = await fetchText("/studio/src/StudioAssetBindings.ts");
  assert.match(bindings, /createStudioImageAssetInputFromFile/);
  assert.match(bindings, /createStudioSpriteAssetCommand/);
  assert.match(bindings, /addStudioImageAsset/);
  assert.match(bindings, /removeStudioAsset/);
  assert.match(bindings, /Bound sprite asset/);

  const adapter = await fetchText("/studio/src/StudioRenderAdapter.ts");
  assert.match(adapter, /new Sprite/);
  assert.match(adapter, /new Texture/);

  const commandFactory = await fetchText("/studio/src/StudioCommandFactory.ts");
  assert.match(commandFactory, /createStudioSpriteAssetCommand/);
  assert.match(commandFactory, /update-sprite-asset/);

  const command = await fetchText("/studio/src/StudioCommand.ts");
  assert.match(command, /case "update-sprite-asset"/);
  assert.match(command, /updateAssetReferences/);

  const save = await fetchText("/studio/src/StudioSave.ts");
  assert.match(save, /createStudioSceneSaveDocument/);
  assert.match(save, /assets: scene\.assets\.map/);
  assert.match(save, /mimeType/);
  assert.match(save, /objectIds/);
  assert.doesNotMatch(save, /src:\s*asset\.src/);

  const load = await fetchText("/studio/src/StudioLoad.ts");
  assert.match(load, /deserializeStudioSceneWithDiagnostics/);
  assert.match(load, /validateStudioAssetReferences/);

  const diagnostics = await fetchText("/studio/src/StudioSceneDiagnostics.ts");
  assert.match(diagnostics, /validateStudioAssetReferences/);
  assert.match(diagnostics, /references missing asset/);
  assert.match(diagnostics, /references missing object/);
});

function startStudioServer() {
  const viteProcess = spawn(process.execPath, [viteBin, "--host", "127.0.0.1", "--port", String(port), "--strictPort"], {
    cwd: studioRoot,
    env: { ...process.env, BROWSER: "none" },
    stdio: ["ignore", "pipe", "pipe"]
  });
  let logs = "";

  viteProcess.stdout.on("data", (chunk) => {
    logs += chunk.toString();
  });
  viteProcess.stderr.on("data", (chunk) => {
    logs += chunk.toString();
  });

  return {
    process: viteProcess,
    getLogs: () => logs
  };
}

async function waitForServer(server) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (server.process.exitCode !== null) {
      throw new Error(`Studio Vite exited before assets smoke started.\n${server.getLogs()}`);
    }

    try {
      await fetchText("/studio/");
      return;
    } catch {
      await delay(100);
    }
  }

  throw new Error(`Studio Vite did not become ready.\n${server.getLogs()}`);
}

async function fetchText(route) {
  const response = await fetch(`${baseUrl}${route}`, {
    headers: { accept: route.endsWith(".ts") ? "text/javascript" : "text/html" }
  });
  const body = await response.text();

  assert.equal(response.status, 200, route);
  assert.doesNotMatch(body, /Internal server error|Failed to resolve import/i, route);
  return body;
}

async function stopServer(viteProcess) {
  if (viteProcess.exitCode !== null || viteProcess.signalCode !== null) {
    return;
  }

  viteProcess.kill("SIGTERM");
  await Promise.race([once(viteProcess, "exit"), delay(2_000)]);
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
