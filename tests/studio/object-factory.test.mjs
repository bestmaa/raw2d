import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

async function importFactoryModule() {
  const source = readFileSync("apps/studio/src/StudioObjectFactory.ts", "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022
    }
  }).outputText;
  const url = `data:text/javascript;base64,${Buffer.from(output).toString("base64")}`;
  return import(url);
}

test("Studio Rect tool factory appends a renderable Rect object", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: []
  };
  const nextScene = module.addStudioRectObject({ scene });

  assert.equal(scene.objects.length, 0);
  assert.equal(nextScene.objects.length, 1);
  assert.deepEqual(nextScene.objects[0], {
    id: "rect-1",
    type: "rect",
    name: "Rect 1",
    x: 120,
    y: 120,
    interaction: { movable: true, resizable: true },
    width: 160,
    height: 96,
    material: {
      fillColor: "#35c2ff",
      strokeColor: "#dff5ff",
      lineWidth: 2
    }
  });
});

test("Studio Rect tool factory offsets repeated Rect objects", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: [{ id: "rect-1", type: "rect", name: "Rect 1", x: 120, y: 120, width: 160, height: 96 }]
  };
  const nextScene = module.addStudioRectObject({ scene });
  const rect = nextScene.objects[1];

  assert.equal(rect.id, "rect-2");
  assert.equal(rect.x, 144);
  assert.equal(rect.y, 144);
});

test("Studio Circle tool factory appends a renderable Circle object", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: []
  };
  const nextScene = module.addStudioCircleObject({ scene });

  assert.equal(nextScene.objects.length, 1);
  assert.deepEqual(nextScene.objects[0], {
    id: "circle-1",
    type: "circle",
    name: "Circle 1",
    x: 220,
    y: 180,
    interaction: { movable: true, resizable: true },
    radius: 56,
    material: {
      fillColor: "#f472b6",
      strokeColor: "#ffe4f1",
      lineWidth: 2
    }
  });
});

test("Studio Circle tool factory offsets repeated Circle objects", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: [{ id: "circle-1", type: "circle", name: "Circle 1", x: 220, y: 180, radius: 56 }]
  };
  const nextScene = module.addStudioCircleObject({ scene });
  const circle = nextScene.objects[1];

  assert.equal(circle.id, "circle-2");
  assert.equal(circle.x, 244);
  assert.equal(circle.y, 204);
});

test("Studio Line tool factory appends a renderable Line object", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: []
  };
  const nextScene = module.addStudioLineObject({ scene });

  assert.equal(nextScene.objects.length, 1);
  assert.deepEqual(nextScene.objects[0], {
    id: "line-1",
    type: "line",
    name: "Line 1",
    x: 120,
    y: 300,
    interaction: { movable: true, resizable: true },
    startX: 0,
    startY: 0,
    endX: 240,
    endY: 0,
    material: {
      strokeColor: "#facc15",
      lineWidth: 5
    }
  });
});

test("Studio Line tool factory offsets repeated Line objects", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: [{ id: "line-1", type: "line", name: "Line 1", x: 120, y: 300, startX: 0, startY: 0, endX: 240, endY: 0 }]
  };
  const nextScene = module.addStudioLineObject({ scene });
  const line = nextScene.objects[1];

  assert.equal(line.id, "line-2");
  assert.equal(line.x, 144);
  assert.equal(line.y, 324);
});

test("Studio Text tool factory appends a renderable Text2D object", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: []
  };
  const nextScene = module.addStudioTextObject({ scene });

  assert.equal(nextScene.objects.length, 1);
  assert.deepEqual(nextScene.objects[0], {
    id: "text-1",
    type: "text2d",
    name: "Text 1",
    x: 160,
    y: 220,
    interaction: { movable: true, resizable: true },
    text: "Raw2D Text",
    font: "32px sans-serif",
    align: "left",
    material: {
      fillColor: "#f8fafc"
    }
  });
});

test("Studio Text tool factory offsets repeated Text2D objects", async () => {
  const module = await importFactoryModule();
  const scene = {
    version: 1,
    name: "Tool Test",
    rendererMode: "canvas",
    camera: { x: 0, y: 0, zoom: 1 },
    objects: [{ id: "text-1", type: "text2d", name: "Text 1", x: 160, y: 220, text: "Raw2D Text" }]
  };
  const nextScene = module.addStudioTextObject({ scene });
  const text = nextScene.objects[1];

  assert.equal(text.id, "text-2");
  assert.equal(text.x, 184);
  assert.equal(text.y, 244);
});
