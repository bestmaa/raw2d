import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import test from "node:test";

const studioRoot = fileURLToPath(new URL("../../apps/studio/", import.meta.url));
const viteBin = fileURLToPath(new URL("../../node_modules/vite/bin/vite.js", import.meta.url));
const port = 6300 + Math.floor(Math.random() * 600);
const baseUrl = `http://127.0.0.1:${port}`;

test("Studio shell serves visual editor controls and runtime wiring", async (t) => {
  const server = startStudioServer();

  t.after(async () => {
    await stopServer(server.process);
  });

  await waitForServer(server);

  const html = await fetchText("/studio/");
  assert.match(html, /studio-root/);
  assert.doesNotMatch(html, /Internal server error|Failed to resolve import/i);

  const main = await fetchText("/studio/src/main.ts");
  assert.match(main, /mountStudioApp/);

  const layout = await fetchText("/studio/src/StudioLayout.ts");
  assert.match(layout, /studio-canvas/);
  assert.match(layout, /renderStudioToolbar/);
  assert.match(layout, /renderStudioCodeDock/);
  assert.match(layout, /data-renderer="\$\{option\.mode\}"/);
  assert.match(layout, /studio-stats/);
  assert.match(layout, /data-stats-renderer/);
  assert.match(layout, /data-studio-status/);
  assert.match(layout, /data-layers-empty/);
  assert.match(layout, /No layers yet\. Create a shape or load the sample\./);
  assert.doesNotMatch(layout, /Scene Root|Workspace Guide/);
  assert.match(layout, /type="checkbox"/);

  const inspector = await fetchText("/studio/src/StudioInspector.ts");
  assert.match(inspector, /moveEnabled/);
  assert.match(inspector, /resizeEnabled/);

  const toolbar = await fetchText("/studio/src/StudioToolbar.ts");
  for (const action of ["new-scene", "sample-scene", "undo", "redo", "group", "ungroup", "save-scene", "load-scene", "download-canvas-code", "export-png", "copy-canvas-code", "copy-webgl-code"]) {
    assert.match(toolbar, new RegExp(action));
  }
  assert.match(toolbar, /data-scene-load-input/);
  assert.match(toolbar, /\/doc#recipe-studio-code/);
  assert.match(toolbar, />Guide</);

  const codeDock = await fetchText("/studio/src/StudioCodeDock.ts");
  assert.match(codeDock, /Generated Raw2D code/);
  assert.match(codeDock, /Selected object code/);
  assert.match(codeDock, /Runnable TypeScript/);
  assert.match(codeDock, /JSON reopens the design/);
  assert.match(codeDock, /copy-canvas-code/);
  assert.match(codeDock, /copy-selected-code/);
  assert.match(codeDock, /download-canvas-code/);
  assert.match(codeDock, /show-full-code/);
  assert.match(codeDock, /show-selected-code/);
  assert.match(codeDock, />Full code</);
  assert.match(codeDock, />Selected code</);

  const renderer = await fetchText("/studio/src/StudioRenderer.ts");
  assert.match(renderer, /mode: "canvas"/);
  assert.match(renderer, /mode: "webgl"/);

  const state = await fetchText("/studio/src/StudioSceneState.ts");
  assert.match(state, /createStudioSampleSceneState/);
  assert.match(state, /sample-rect/);
  assert.match(state, /sample-circle/);
  assert.match(state, /sample-text/);

  const adapter = await fetchText("/studio/src/StudioRenderAdapter.ts");
  assert.match(adapter, /createRuntimeSceneFromStudioState/);
  assert.match(adapter, /new Rect/);
  assert.match(adapter, /new Circle/);
  assert.match(adapter, /new Text2D/);

  const app = await fetchText("/studio/src/StudioApp.ts");
  assert.match(app, /applyStudioHistoryCommand/);
  assert.match(app, /createStudioCreateObjectCommand/);
  assert.match(app, /createStudioKeyboardCommand/);
  assert.match(app, /createStudioCodeDockModel/);
  assert.match(app, /showResizeHandles/);

  const keyboardFactory = await fetchText("/studio/src/StudioKeyboardCommandFactory.ts");
  assert.match(keyboardFactory, /createStudioDeleteObjectsCommand/);
  assert.match(keyboardFactory, /createStudioTransformBatchCommand/);

  const appActions = await fetchText("/studio/src/StudioAppActions.ts");
  assert.match(appActions, /copyStudioCanvasCode/);
  assert.match(appActions, /copyStudioSelectedObjectCode/);
  assert.match(appActions, /copyStudioWebGLCode/);
  assert.match(appActions, /setCodeDockMode/);

  const canvasBindings = await fetchText("/studio/src/StudioCanvasBindings.ts");
  assert.match(canvasBindings, /createStudioTransformCommand/);
  assert.match(canvasBindings, /createStudioTransformBatchCommand/);
  assert.match(canvasBindings, /recordCanvasTransform/);
  assert.match(canvasBindings, /getInteractions/);
  assert.match(canvasBindings, /!interactions\.moveEnabled/);
  assert.match(canvasBindings, /!interactions\.resizeEnabled/);

  const propertyBindings = await fetchText("/studio/src/StudioPropertyBindings.ts");
  assert.match(propertyBindings, /createStudioTransformCommand/);
  assert.match(propertyBindings, /createStudioMaterialCommand/);
  assert.match(propertyBindings, /createStudioTextCommand/);
  assert.match(propertyBindings, /syncStudioPropertySummary/);

  const layerBindings = await fetchText("/studio/src/StudioLayerBindings.ts");
  assert.match(layerBindings, /createStudioVisibilityCommand/);
  assert.match(layerBindings, /createStudioReorderCommand/);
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
  for (let attempt = 0; attempt < 200; attempt += 1) {
    if (server.process.exitCode !== null) {
      throw new Error(`Studio Vite exited before smoke test started.\n${server.getLogs()}`);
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
