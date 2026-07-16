import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));

test("practical recipes cover Canvas interaction React and Studio code export", async () => {
  const recipes = await read("src/pages/DocRecipeTopics.ts");
  const topics = await read("src/pages/DocTopics.ts");

  assert.match(recipes, /Build A 2D Poster/);
  assert.match(recipes, /InteractionController/);
  assert.match(recipes, /Raw2DCanvas/);
  assert.match(recipes, /Generated Raw2D code update live/);
  assert.match(topics, /Practical Recipes/);
  assert.match(topics, /recipeTopics/);
});

async function read(relativePath) {
  return readFile(new URL(relativePath, `file://${root}/`), "utf8");
}
