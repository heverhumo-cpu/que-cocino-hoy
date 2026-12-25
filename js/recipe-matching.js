const aliases = {
  papa: "patata", papas: "patata", patatas: "patata",
  huevo: "huevos", tomates: "tomate", zanahorias: "zanahoria",
  cebollas: "cebolla", ajos: "ajo", pollos: "pollo", limones: "limon",
  alubia: "frijol", alubias: "frijol", frijoles: "frijol"
};

export function normalizeIngredient(value) {
  const clean = String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  return aliases[clean] || clean;
}

export function scoreRecipe(recipe, pantry) {
  const available = new Set([...pantry].map(normalizeIngredient));
  const required = recipe.ingredients || [];
  const missing = required.filter(name => !available.has(normalizeIngredient(name)));
  const matched = required.length - missing.length;
  return { matched, total: required.length, missing, ratio: required.length ? matched / required.length : 0 };
}

export function rankRecipes(recipes, pantry) {
  return [...recipes].sort((a, b) => {
    const left = scoreRecipe(a, pantry), right = scoreRecipe(b, pantry);
    return right.matched - left.matched || left.missing.length - right.missing.length || right.ratio - left.ratio || a.time - b.time;
  });
}
