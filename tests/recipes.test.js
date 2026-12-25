import test from "node:test";
import assert from "node:assert/strict";
import { recipes, ingredients, categories } from "../data/recipes.js";

test("recipe catalog has unique ids and useful content", () => {
  assert.ok(recipes.length >= 12, "Add enough recipes for a useful first catalog");
  const ids = recipes.map(recipe => recipe.id);
  assert.equal(new Set(ids).size, ids.length, "Recipe ids must be unique");
  for (const recipe of recipes) {
    assert.ok(recipe.name && recipe.description && recipe.steps.length >= 3);
    assert.ok(recipe.time > 0 && recipe.ingredients.length > 0);
    assert.ok(recipe.ingredients.every(name => typeof name === "string"));
  }
});

test("recipe ingredients are represented in the pantry catalog", () => {
  const names = new Set(ingredients.map(item => item.name));
  const unknown = [...new Set(recipes.flatMap(recipe => recipe.ingredients))].filter(name => !names.has(name));
  assert.deepEqual(unknown, [], "Every recipe ingredient should be selectable in the pantry");
});

test("every recipe category exists", () => {
  const names = new Set(categories.map(category => category.name));
  assert.ok(recipes.every(recipe => names.has(recipe.category)));
});
