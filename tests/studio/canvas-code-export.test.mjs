import assert from "node:assert/strict";
import test from "node:test";
import { importStudioCodeExporter } from "./studio-code-export-test-utils.mjs";

const importCanvasCodeExportModule = () => importStudioCodeExporter("apps/studio/src/StudioCanvasCodeExport.ts");

function createScene() {
  return {
    version: 1,
    name: "Export Test",
    rendererMode: "canvas",
    camera: { x: 4, y: 8, zoom: 2 },
    assets: [],
    objects: [
      {
        id: "rect-1",
        type: "rect",
        name: "Card",
        x: 10,
        y: 20,
        width: 120,
        height: 80,
        interaction: { movable: false, resizable: true },
        material: { fillColor: "#35c2ff", lineWidth: 2 }
      },
      { id: "text-1", type: "text2d", name: "Label", x: 40, y: 60, text: "Raw2D", font: "24px sans-serif", align: "center" },
      { id: "sprite-1", type: "sprite", name: "Sprite", x: 80, y: 90, width: 32, height: 32, assetSlot: "asset-1" }
    ]
  };
}

test("Studio Canvas code export generates public Raw2D code", async () => {
  const module = await importCanvasCodeExportModule();
  const code = module.createStudioCanvasCode({ scene: createScene() });

  assert.match(code, /from "raw2d"/);
  assert.match(code, /new Canvas/);
  assert.match(code, /new Scene/);
  assert.match(code, /new Camera2D/);
  assert.match(code, /new Rect/);
  assert.match(code, /new Text2D/);
  assert.match(code, /align: "center"/);
  assert.match(code, /origin: "center"/);
  assert.match(code, /new Sprite/);
  assert.match(code, /new Texture/);
  assert.match(code, /new BasicMaterial/);
  assert.match(code, /new InteractionController/);
  assert.match(code, /interaction\.enableDrag\(\)/);
  assert.match(code, /interaction\.enableResize\(\)/);
  assert.match(code, /interaction\.getResizeHandles\(\)/);
  assert.match(code, /renderer\.render\(scene, camera\)/);
  assert.match(code, /new InteractionController/);
  assert.match(code, /interaction\.attach\(object1/);
  assert.match(code, /drag: false/);
  assert.match(code, /resize: true/);
  assert.match(code, /onChange: \(\) => render\(\)/);
  assert.doesNotMatch(code, /Studio/);
  assert.doesNotMatch(code, /apps\/studio/);
});

test("Studio Canvas code export independently controls move and resize code", async () => {
  const module = await importCanvasCodeExportModule();
  const moveOnly = module.createStudioCanvasCode({
    scene: createScene(),
    interactions: { moveEnabled: true, resizeEnabled: false }
  });
  const staticCode = module.createStudioCanvasCode({
    scene: createScene(),
    interactions: { moveEnabled: false, resizeEnabled: false }
  });

  assert.match(moveOnly, /interaction\.enableDrag\(\)/);
  assert.doesNotMatch(moveOnly, /interaction\.enableResize\(\)/);
  assert.doesNotMatch(moveOnly, /interaction\.getResizeHandles\(\)/);
  assert.doesNotMatch(moveOnly, /resize: true/);
  assert.doesNotMatch(staticCode, /InteractionController/);
  assert.doesNotMatch(staticCode, /interaction\.enableDrag\(\)/);
  assert.doesNotMatch(staticCode, /interaction\.enableResize\(\)/);
  assert.match(staticCode, /renderer\.render\(scene, camera\)/);

  const resizeOnly = module.createStudioCanvasCode({
    scene: createScene(),
    interactions: { moveEnabled: false, resizeEnabled: true }
  });
  assert.doesNotMatch(resizeOnly, /drag: true/);
  assert.match(resizeOnly, /resize: true/);
});

test("Studio Canvas code export returns only the selected object constructor", async () => {
  const module = await importCanvasCodeExportModule();
  const code = module.createStudioSelectedObjectCode({
    scene: createScene(),
    selectedObjectId: "text-1"
  });

  assert.match(code, /^const object1 = new Text2D/);
  assert.match(code, /text: "Raw2D"/);
  assert.match(code, /align: "center"/);
  assert.doesNotMatch(code, /import \{/);
  assert.doesNotMatch(code, /new Scene/);
  assert.doesNotMatch(code, /new Rect/);
  assert.doesNotMatch(code, /new Sprite/);
});

test("Studio Canvas code export copies generated code to clipboard", async () => {
  const module = await importCanvasCodeExportModule();
  let clipboardText = "";
  const code = await module.copyStudioCanvasCode({
    scene: createScene(),
    clipboard: {
      async writeText(value) {
        clipboardText = value;
      }
    }
  });

  assert.equal(clipboardText, code);
  assert.match(clipboardText, /new Canvas/);
});

test("Studio Canvas code export copies selected object code", async () => {
  const module = await importCanvasCodeExportModule();
  let clipboardText = "";
  const code = await module.copyStudioSelectedObjectCode({
    scene: createScene(),
    selectedObjectId: "rect-1",
    clipboard: { async writeText(value) { clipboardText = value; } }
  });

  assert.equal(clipboardText, code);
  assert.match(code, /^const object1 = new Rect/);
  assert.doesNotMatch(code, /scene\.add/);
});

test("Studio Canvas code export downloads a named TypeScript file", async () => {
  const module = await importCanvasCodeExportModule();
  let clicked = false;
  let downloadName = "";
  let downloadedBlob;
  let revokedUrl = "";
  const anchor = {
    href: "",
    download: "",
    click() {
      clicked = true;
      downloadName = this.download;
    }
  };
  const code = module.downloadStudioCanvasCode({
    scene: createScene(),
    documentRef: { createElement: () => anchor },
    urlRef: {
      createObjectURL: (blob) => {
        downloadedBlob = blob;
        return "blob:raw2d-code";
      },
      revokeObjectURL: (url) => { revokedUrl = url; }
    }
  });

  assert.equal(clicked, true);
  assert.equal(downloadName, "export-test.raw2d.ts");
  assert.equal(revokedUrl, "blob:raw2d-code");
  assert.equal(downloadedBlob.type, "text/typescript;charset=utf-8");
  assert.equal(await downloadedBlob.text(), `${code}\n`);
  assert.match(code, /new Text2D/);
});

test("Studio Canvas code export always quotes user strings that resemble code", async () => {
  const module = await importCanvasCodeExportModule();
  const scene = createScene();
  scene.objects[0] = {
    ...scene.objects[0],
    name: "new Rect({ injected: true })",
    material: { fillColor: "new Color()" }
  };
  scene.objects[1] = { ...scene.objects[1], text: "new Text2D({ unsafe: true })" };
  const code = module.createStudioCanvasCode({ scene });

  assert.match(code, /name: "new Rect\(\{ injected: true \}\)"/);
  assert.match(code, /fillColor: "new Color\(\)"/);
  assert.match(code, /text: "new Text2D\(\{ unsafe: true \}\)"/);
});
