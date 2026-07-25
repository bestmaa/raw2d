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

test("Studio persistence controls load through the browser dev server", async (t) => {
  const server = startStudioServer();

  t.after(async () => {
    await stopServer(server.process);
  });

  await waitForServer(server);

  const html = await fetchText("/studio/");
  assert.match(html, /studio-root/);
  assert.doesNotMatch(html, /Internal server error|Failed to resolve import/i);

  const toolbar = await fetchText("/studio/src/StudioToolbar.ts");
  assert.match(toolbar, /button\("save-scene"/);
  assert.match(toolbar, /button\("load-scene"/);
  assert.match(toolbar, /data-scene-load-input/);
  assert.match(toolbar, /"export-png"/);

  const actions = await fetchText("/studio/src/StudioAppActions.ts");
  assert.match(actions, /downloadStudioScene/);
  assert.match(actions, /clickStudioSceneLoadInput/);
  assert.match(actions, /downloadStudioCanvasPng/);
  assert.match(actions, /Loaded scene with warnings/);
  assert.match(actions, /Import error:/);

  const save = await fetchText("/studio/src/StudioSave.ts");
  assert.match(save, /serializeStudioScene/);
  assert.match(save, /createStudioSceneFilename/);
  assert.match(save, /application\/json/);

  const load = await fetchText("/studio/src/StudioLoad.ts");
  assert.match(load, /deserializeStudioScene/);
  assert.match(load, /readStudioSceneFileWithDiagnostics/);
  assert.match(load, /isRaw2DMcpSceneDocument/);
  assert.match(load, /Unsupported Studio object type/);
  assert.match(load, /Invalid Studio .* geometry/);

  const mcpImport = await fetchText("/studio/src/StudioMcpImport.ts");
  assert.match(mcpImport, /importStudioSceneFromMcpDocument/);
  assert.match(mcpImport, /createUniqueId/);
  assert.match(mcpImport, /invalid id/);

  const png = await fetchText("/studio/src/StudioPngExport.ts");
  assert.match(png, /getStudioCanvasPngDataUrl/);
  assert.match(png, /toDataURL\("image\/png"\)/);
  assert.match(png, /createStudioPngFilename/);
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
      throw new Error(`Studio Vite exited before persistence smoke started.\n${server.getLogs()}`);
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
