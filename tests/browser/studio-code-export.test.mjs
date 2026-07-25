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

test("Studio code export wiring loads through browser server", async (t) => {
  const server = startStudioServer();

  t.after(async () => stopServer(server.process));
  await waitForServer(server);

  const toolbar = await fetchText("/studio/src/StudioToolbar.ts");
  assert.match(toolbar, /"copy-canvas-code"/);
  assert.match(toolbar, /"copy-webgl-code"/);

  const actions = await fetchText("/studio/src/StudioAppActions.ts");
  assert.match(actions, /copyStudioCanvasCode/);
  assert.match(actions, /copyStudioWebGLCode/);
  assert.match(actions, /Copied Canvas code/);
  assert.match(actions, /Copied WebGL code with warnings/);

  const exportSource = await fetchText("/studio/src/StudioCanvasCodeExport.ts");
  assert.match(exportSource, /from "raw2d"/);
  assert.match(exportSource, /navigator\.clipboard/);
  assert.match(exportSource, /new Canvas/);
  assert.doesNotMatch(exportSource, /from "\.\/StudioRenderAdapter"/);

  const webglExportSource = await fetchText("/studio/src/StudioWebGLCodeExport.ts");
  assert.match(webglExportSource, /WebGLRenderer2D/);
  assert.match(webglExportSource, /isWebGL2Available/);
  assert.match(webglExportSource, /WebGL support warning/);
  assert.match(webglExportSource, /navigator\.clipboard/);
  assert.doesNotMatch(webglExportSource, /from "\.\/StudioRenderAdapter"/);
});

function startStudioServer() {
  const viteProcess = spawn(process.execPath, [viteBin, "--host", "127.0.0.1", "--port", String(port), "--strictPort"], {
    cwd: studioRoot,
    env: { ...process.env, BROWSER: "none" },
    stdio: ["ignore", "pipe", "pipe"]
  });
  let logs = "";

  viteProcess.stdout.on("data", (chunk) => { logs += chunk.toString(); });
  viteProcess.stderr.on("data", (chunk) => { logs += chunk.toString(); });
  return { process: viteProcess, getLogs: () => logs };
}

async function waitForServer(server) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (server.process.exitCode !== null) {
      throw new Error(`Studio Vite exited before code export smoke started.\n${server.getLogs()}`);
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
  if (viteProcess.exitCode !== null || viteProcess.signalCode !== null) return;
  viteProcess.kill("SIGTERM");
  await Promise.race([once(viteProcess, "exit"), delay(2_000)]);
}

function delay(ms) {
  return new Promise((resolve) => { setTimeout(resolve, ms); });
}
