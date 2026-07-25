import assert from "node:assert/strict";
import { join } from "node:path";
import test from "node:test";
import ts from "typescript";
import { importStudioCodeExporter } from "./studio-code-export-test-utils.mjs";

const root = process.cwd();

function createCompleteScene(rendererMode) {
  return {
    version: 1,
    name: "Generated Code Contract",
    rendererMode,
    camera: { x: 10, y: 20, zoom: 1.5 },
    assets: [],
    objects: [
      { id: "rect-1", type: "rect", name: "Card", x: 10, y: 20, width: 120, height: 80, material: { fillColor: "#35c2ff" } },
      { id: "circle-1", type: "circle", name: "Badge", x: 180, y: 60, radius: 32 },
      { id: "line-1", type: "line", name: "Rule", x: 20, y: 130, startX: 0, startY: 0, endX: 180, endY: 10 },
      { id: "text-1", type: "text2d", name: "new title", x: 200, y: 180, text: "new Text2D({ unsafe: true })", font: "32px sans-serif", align: "center" },
      { id: "sprite-1", type: "sprite", name: "Image", x: 20, y: 220, width: 64, height: 64, assetSlot: "asset-1" },
      {
        id: "group-1",
        type: "group",
        name: "Group",
        x: 300,
        y: 240,
        children: [
          { id: "group-rect", type: "rect", name: "Nested", x: 0, y: 0, width: 40, height: 30 }
        ]
      }
    ]
  };
}

function getGeneratedCodeDiagnostics(code, fileName) {
  const generatedPath = join(root, fileName);
  const options = {
    target: ts.ScriptTarget.ES2023,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    lib: ["lib.es2023.d.ts", "lib.dom.d.ts"],
    baseUrl: root,
    paths: {
      raw2d: ["packages/raw2d/src/index.ts"],
      "raw2d-canvas": ["packages/canvas/src/index.ts"],
      "raw2d-core": ["packages/core/src/index.ts"],
      "raw2d-effects": ["packages/effects/src/index.ts"],
      "raw2d-interaction": ["packages/interaction/src/index.ts"],
      "raw2d-sprite": ["packages/sprite/src/index.ts"],
      "raw2d-text": ["packages/text/src/index.ts"],
      "raw2d-webgl": ["packages/webgl/src/index.ts"]
    },
    strict: true,
    skipLibCheck: true,
    ignoreDeprecations: "6.0",
    noEmit: true
  };
  const host = ts.createCompilerHost(options);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);

  host.fileExists = (path) => path === generatedPath || fileExists(path);
  host.readFile = (path) => path === generatedPath ? code : readFile(path);
  host.getSourceFile = (path, languageVersion) => {
    if (path === generatedPath) {
      return ts.createSourceFile(path, code, languageVersion, true);
    }
    const source = host.readFile(path);
    return source === undefined ? undefined : ts.createSourceFile(path, source, languageVersion, true);
  };

  const program = ts.createProgram([generatedPath], options, host);
  return ts.getPreEmitDiagnostics(program);
}

function assertCompiles(code, fileName) {
  const diagnostics = getGeneratedCodeDiagnostics(code, fileName);
  const messages = diagnostics.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));

  assert.deepEqual(messages, []);
}

test("Studio Canvas generated TypeScript compiles against the public Raw2D API", async () => {
  const module = await importStudioCodeExporter("apps/studio/src/StudioCanvasCodeExport.ts");
  const code = module.createStudioCanvasCode({ scene: createCompleteScene("canvas") });

  assertCompiles(code, "generated-canvas.raw2d.ts");
});

test("Studio WebGL generated TypeScript compiles against the public Raw2D API", async () => {
  const module = await importStudioCodeExporter("apps/studio/src/StudioWebGLCodeExport.ts");
  const code = module.createStudioWebGLCode({ scene: createCompleteScene("webgl") });

  assertCompiles(code, "generated-webgl.raw2d.ts");
});
