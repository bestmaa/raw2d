import assert from "node:assert/strict";
import test from "node:test";
import { Group2D, Rect } from "raw2d-core";

test("Group2D stores children without duplicates", () => {
  const group = new Group2D({ name: "panel", x: 20, y: 40 });
  const rect = new Rect({ width: 20, height: 20 });

  group.add(rect);
  group.add(rect);

  assert.equal(group.name, "panel");
  assert.equal(group.x, 20);
  assert.equal(group.y, 40);
  assert.deepEqual(group.getChildren(), [rect]);
});

test("Group2D removes and clears children", () => {
  const first = new Rect({ width: 20, height: 20 });
  const second = new Rect({ width: 20, height: 20 });
  const group = new Group2D({ children: [first, second] });

  group.remove(first);

  assert.deepEqual(group.getChildren(), [second]);

  group.clear();

  assert.deepEqual(group.getChildren(), []);
});

test("Group2D cannot add itself", () => {
  const group = new Group2D();

  assert.throws(() => group.add(group), /cannot add itself/);
});

test("Group2D rejects indirect parent cycles without changing the hierarchy", () => {
  const outer = new Group2D({ name: "outer" });
  const middle = new Group2D({ name: "middle" });
  const inner = new Group2D({ name: "inner" });

  outer.add(middle);
  middle.add(inner);

  assert.throws(() => inner.add(outer), /parent cycle/);
  assert.deepEqual(outer.getChildren(), [middle]);
  assert.deepEqual(middle.getChildren(), [inner]);
  assert.deepEqual(inner.getChildren(), []);
});

test("Group2D requires explicit removal before reparenting a child", () => {
  const first = new Group2D({ name: "first" });
  const second = new Group2D({ name: "second" });
  const rect = new Rect({ width: 20, height: 20 });

  first.add(rect);

  assert.throws(() => second.add(rect), /Remove it from its current parent/);
  assert.deepEqual(first.getChildren(), [rect]);
  assert.deepEqual(second.getChildren(), []);

  first.remove(rect);
  second.add(rect);

  assert.deepEqual(first.getChildren(), []);
  assert.deepEqual(second.getChildren(), [rect]);
});
