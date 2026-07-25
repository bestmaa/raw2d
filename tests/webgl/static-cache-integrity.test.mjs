import assert from "node:assert/strict";
import test from "node:test";
import { Camera2D, Group2D, Rect, Scene } from "raw2d-core";
import { WebGLRenderer2D } from "raw2d-webgl";
import { createFakeCanvas, createFakeWebGL2Context } from "./texture-stats-utils.mjs";

test("WebGL static cache invalidates when a parent transform changes", () => {
  const renderer = new WebGLRenderer2D({
    canvas: createFakeCanvas(createFakeWebGL2Context()),
    width: 100,
    height: 100
  });
  const scene = new Scene();
  const group = new Group2D({ x: 10, y: 10 });
  const rect = new Rect({ width: 20, height: 20 });

  rect.setRenderMode("static");
  group.add(rect);
  scene.add(group);

  renderer.render(scene, new Camera2D());
  renderer.render(scene, new Camera2D());
  assert.equal(renderer.getStats().staticCacheHits, 1);

  group.setPosition(40, 25);
  renderer.render(scene, new Camera2D());

  assert.equal(renderer.getStats().staticCacheHits, 0);
  assert.equal(renderer.getStats().staticCacheMisses, 1);
});
