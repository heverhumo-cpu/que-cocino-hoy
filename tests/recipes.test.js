import test from "node:test";
import assert from "node:assert/strict";
import { recipes as baseRecipes, ingredients as baseIngredients, categories as baseCategories } from "../data/recipes.js";
import { expandedRecipes, expandedIngredients, expandedCategories } from "../data/recipes-expanded.js";
import { recipePhotos } from "../data/recipe-photos.js";
import { excludedRecipeIds, curatedRecipes, curatedIngredients } from "../data/recipe-curation.js";
const recipes=[...baseRecipes,...expandedRecipes].filter(recipe=>!excludedRecipeIds.has(recipe.id)).concat(curatedRecipes);
recipes.forEach(recipe=>{if(recipePhotos[recipe.id])recipe.image=recipePhotos[recipe.id].url;});
const ingredients=[...baseIngredients,...expandedIngredients,...curatedIngredients].filter((x,i,a)=>a.findIndex(y=>y.name===x.name)===i);
const categories=[...baseCategories,...expandedCategories];

test("recipe catalog has unique ids and useful content", () => {
  assert.ok(recipes.length >= 105, "The curated catalog should retain a substantial collection of complete recipes");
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

test("the pantry offers complete chicken-and-potato recipe ideas",()=>{
  const simple = recipes.filter(recipe =>
    recipe.ingredients.includes("Pollo") &&
    (recipe.ingredients.includes("Patata") || recipe.ingredients.includes("Papa sabanera")) &&
    recipe.ingredients.length <= 12
  );
  assert.ok(simple.length >= 2, "Chicken-and-potato meals should remain discoverable even when their seasonings are listed");
});

test("every recipe has an image and curated photo credits point to real catalog entries", () => {
  assert.ok(recipes.every(recipe => typeof recipe.image === "string" && recipe.image.length > 0));
  const recipeIds = new Set(recipes.map(recipe => recipe.id));
  for (const [id, photo] of Object.entries(recipePhotos)) {
    assert.ok(recipeIds.has(id), `Photo mapping ${id} must reference a recipe`);
    assert.ok(photo.url.startsWith("https://"));
    assert.ok(photo.source.startsWith("https://"));
    assert.ok(photo.credit && photo.license);
  }
  assert.ok(Object.keys(recipePhotos).length >= 86, "Keep a useful set of curated real photos");
  assert.ok(curatedRecipes.length >= 6, "Add a substantial new set of complete recipes");
  assert.ok([...excludedRecipeIds].every(id=>!recipes.some(r=>r.id===id)), "Editorial exclusions must not appear in the visible catalogue");
});

import { babyRecipes } from "../data/baby-food.js";
test("baby food module has independent stage-based recipes and safe preparation notes", () => {
  assert.ok(babyRecipes.length >= 30);
  assert.equal(new Set(babyRecipes.map(r=>r.id)).size,babyRecipes.length);
  assert.ok(babyRecipes.every(r=>r.id && r.name && r.ingredients.length>0));
  assert.ok(babyRecipes.every(r => r.id && r.name && ["6-8","9-11","12-24"].includes(r.age) && r.ingredients?.length > 0));
  assert.ok(babyRecipes.some(r => r.ingredients.includes("Huevo")));
  assert.ok(babyRecipes.every(r => r.ingredients.length > 0));
});

import { normalizeIngredient, scoreRecipe, rankRecipes, formatRecipeAmount } from "../js/recipe-matching.js";
test("pantry matching normalizes accents, singulars and potato synonyms", () => {
  assert.equal(normalizeIngredient("PAPAS"), "patata");
  assert.equal(normalizeIngredient("limón"), "limon");
  assert.equal(normalizeIngredient("Huevos"), "huevos");
});
test("pantry scoring identifies exactly which ingredients are missing", () => {
  const result = scoreRecipe({ ingredients: ["Pollo", "Patata", "Cebolla"] }, new Set(["Papas", "Cebolla"]));
  assert.equal(result.matched, 2);
  assert.deepEqual(result.missing, ["Pollo"]);
});
test("pantry ranking prioritizes complete recipes and then the closest matches", () => {
  const pantry = new Set(["Arroz", "Tomate", "Cebolla"]);
  const items = [
    { id: "far", ingredients: ["Pollo", "Patata", "Ajo", "Zanahoria"], time: 10 },
    { id: "close", ingredients: ["Arroz", "Tomate", "Pollo"], time: 20 },
    { id: "exact", ingredients: ["Arroz", "Tomate"], time: 30 }
  ];
  assert.deepEqual(rankRecipes(items, pantry).map(r => r.id), ["exact", "close", "far"]);
});

test("every recipe ingredient has a defined amount and specific cooking steps",()=>{
  for(const recipe of recipes){
    assert.ok(recipe.amounts && typeof recipe.amounts==="object",recipe.name+" needs an amounts map");
    for(const name of recipe.ingredients)assert.ok(recipe.amounts[name],recipe.name+" is missing an amount for "+name);
    assert.ok(Array.isArray(recipe.steps)&&recipe.steps.length>=3,recipe.name+" needs complete steps");
    assert.ok(recipe.steps.every(step=>typeof step==="string"&&step.trim().length>=20),recipe.name+" has an incomplete step");
    assert.ok(recipe.image && typeof recipe.image === "string",recipe.name+" is missing its recipe image");
  }
});
test("ingredient quantities scale from each recipe's own serving base and read naturally",()=>{
  assert.equal(formatRecipeAmount("2 tazas cocidas","Arroz",4,4),"2 tazas cocidas de arroz");
  assert.equal(formatRecipeAmount("1 grande (250–300 g)","Patata",2,2),"1 patata grande (250–300 g)");
  assert.equal(formatRecipeAmount("1½ tazas","Lentejas",2,4),"¾ taza de lentejas");
  assert.equal(formatRecipeAmount("2","Huevos",4,2),"4 huevos");
  assert.equal(formatRecipeAmount("400 ml para arroz y 100 ml para guiso","Agua",4,2),"800 ml para arroz y 200 ml para guiso de agua");
  assert.equal(formatRecipeAmount("80 g para la bechamel + 50 g para rebozar","Harina",4,2),"160 g para la bechamel + 100 g para rebozar de harina");
  assert.equal(formatRecipeAmount("4 filetes de lomo de 150 g","Cerdo",4,2),"8 filetes de lomo de 150 g de cerdo");
  assert.equal(formatRecipeAmount("1 taza (180–200 g) de harina de maíz","Harina de maíz",4,2),"2 tazas (360–400 g) de harina de maíz");
  assert.equal(formatRecipeAmount("150 ml para freír + 1 cucharada para la salsa","Aceite vegetal",4,2),"300 ml para freír + 2 cucharadas para la salsa de aceite vegetal");
  assert.equal(formatRecipeAmount("3 cucharadas (45 g) + 1 cucharadita","Miso",4,2),"6 cucharadas (90 g) + 2 cucharaditas de miso");
});

test("ceviche lists salt and an optional ají without adding unneeded pepper",()=>{
  const ceviche=recipes.find(recipe=>recipe.id==="ceviche");
  assert.ok(ceviche);
  assert.ok(ceviche.ingredients.includes("Sal"));
  assert.ok(!ceviche.ingredients.includes("Pimienta negra"));
  assert.equal(ceviche.amounts.Sal,"al gusto");
  assert.match(ceviche.amounts.Ají,/1 ají pequeño/i);
  assert.match(ceviche.amounts.Ají,/opcional/i);
  assert.equal(formatRecipeAmount("al gusto","Sal",4,4),"Sal al gusto");
});
test("Colombian recipes list the components used in their methods",()=>{
  const ajiaco=recipes.find(r=>r.id==="ajiaco-colombiano");
  const sancocho=recipes.find(r=>r.id==="sancocho");
  const bandeja=recipes.find(r=>r.id==="bandeja-paisa");
  assert.ok(ajiaco.ingredients.includes("Caldo"));
  assert.ok(ajiaco.ingredients.includes("Guascas"));
  assert.ok(ajiaco.steps.some(step=>/guascas/i.test(step)));
  assert.ok(sancocho.ingredients.includes("Caldo"));
  assert.ok(sancocho.steps.some(step=>/cilantro/i.test(step)));
  for(const name of ["Chicharrón","Chorizo","Morcilla","Arepa"]) {
    assert.ok(bandeja.ingredients.includes(name), "Bandeja paisa should include "+name);
    assert.ok(bandeja.steps.some(step=>step.toLowerCase().includes(name.toLowerCase())), "Bandeja paisa method should prepare "+name);
  }
});
test("Polish potato pancakes use traditional proportions and a starch-saving method",()=>{
  const placki=recipes.find(r=>r.id==="placki-ziemniaczane");
  assert.ok(placki);
  assert.match(placki.amounts.Patata,/1 kg/);
  assert.match(placki.amounts.Harina,/20–30 g/);
  assert.ok(placki.steps.some(step=>/fécula blanca del fondo/i.test(step)));
  assert.ok(placki.steps.some(step=>/inmediatamente/i.test(step)));
});
test("Polish żurek includes potatoes and adjusts fermented rye starter to taste",()=>{
  const zurek=recipes.find(r=>r.id==="zurek");
  assert.ok(zurek.ingredients.includes("Patata"));
  assert.match(zurek.amounts["Zakwas de centeno"],/ajustar según acidez/);
  assert.ok(zurek.steps.some(step=>/patatas en cubos/i.test(step)));
  assert.ok(zurek.steps.some(step=>/más zakwas/i.test(step)));
});
test("recipes shown in the audit have coherent ingredient names and amounts",()=>{
  const bandeja=recipes.find(r=>r.id==="bandeja-paisa");
  assert.match(bandeja.amounts.Frijoles,/400 g de frijoles cocidos/);
  assert.match(bandeja.amounts["Carne de res"],/400 g de carne molida/);
  const frijoles=recipes.find(r=>r.id==="frijoles-guisados");
  assert.match(frijoles.amounts.Frijoles,/250 g de frijoles cocidos/);
  const ceviche=recipes.find(r=>r.id==="ceviche");
  assert.match(ceviche.amounts.Ají,/opcional/);
  assert.doesNotMatch(ceviche.steps.join(" "),/pimienta negra/i);
  const arroz=recipes.find(r=>r.id==="arroz-leche");
  assert.ok(arroz.ingredients.includes("Agua"));
  assert.ok(arroz.ingredients.includes("Mantequilla"));
  assert.match(arroz.amounts.Agua,/250 ml/);
  assert.match(arroz.amounts.Mantequilla,/50 g/);
  assert.match(arroz.amounts.Leche,/1,2 litros/);
  assert.match(arroz.amounts.Azúcar,/180 g/);
  assert.match(arroz.steps.join(" "),/2–2½ horas/);
  assert.ok(arroz.steps.join(" ").includes("leche"));
  const carbonara=recipes.find(r=>r.id==="carbonara");
  assert.match(carbonara.amounts["Yemas de huevo"],/4 yemas/);
  assert.doesNotMatch(carbonara.steps.join(" "),/nata|crema de leche/i);
  const butter=recipes.find(r=>r.id==="butter-chicken");
  assert.ok(butter.ingredients.includes("Agua"));
  const chilindron=recipes.find(r=>r.id==="pollo-chilindron");
  assert.ok(chilindron.ingredients.includes("Pimiento verde"));
  assert.ok(chilindron.ingredients.includes("Pimienta negra"));
  assert.ok(!chilindron.ingredients.includes("Pimiento rojo"));
  assert.match(butter.amounts.Nata,/180 ml/);
  assert.match(butter.amounts.Mantequilla,/30 g/);
});
test("visible expanded recipes never reuse generic cooking templates",()=>{
  const visibleExpanded=expandedRecipes.filter(recipe=>!excludedRecipeIds.has(recipe.id));
  const stepArrays=visibleExpanded.map(recipe=>recipe.steps);
  assert.equal(new Set(stepArrays).size,stepArrays.length,
    "Each visible expanded recipe must have its own recipe-specific preparation; shared generic templates are not acceptable");
  for(const recipe of visibleExpanded){
    assert.ok(recipe.steps.length>=4,recipe.name+" needs a complete, recipe-specific method");
    assert.ok(recipe.steps.every(step=>step.trim().length>=45),recipe.name+" contains an overly generic or incomplete step");
    assert.ok(recipe.ingredients.every(name=>recipe.amounts?.[name]),recipe.name+" has an ingredient without a quantity");
  }
});

test("recipe instructions do not use key vegetables absent from the ingredient list",()=>{
 const checks=[
  [/\bberenjen(?:a|as)\b/i,"Berenjena"],
  [/\bcalabac(?:ín|ines)\b/i,"Calabacín"],
  [/\bpepino(?:s)?\b/i,"Pepino"],
  [/\baguacate(?:s)?\b/i,"Aguacate"],
  [/\bzanahoria(?:s)?\b/i,"Zanahoria"],
  [/\bpimiento(?:s)?\b/i,["Pimiento","Pimiento verde","Pimiento rojo seco","Pimiento rojo"]],
  [/\bguisantes\b/i,"Guisantes"],
  [/\bespinaca\b/i,"Espinaca"],
  [/\bchampiñones\b/i,"Champiñones"],
  [/\bpatata(?:s)?\b/i,"Patata"]
 ];
 for(const recipe of recipes){
  const text=recipe.steps.join(" ");
  for(const [pattern,name] of checks){
   if(pattern.test(text)){const names=Array.isArray(name)?name:[name];assert.ok(recipe.ingredients.some(x=>names.some(n=>x.toLowerCase()===n.toLowerCase())),recipe.name+" mentions "+names[0]+" in the method but does not list it");}
  }
 }
});
test("base recipe methods do not introduce unlisted vegetables and cooking staples",()=>{
 const checks=[
  [/\\bberenjen(?:a|as)\\b/i,["Berenjena"]],
  [/\\bcalabac(?:ín|ines)\\b/i,["Calabacín"]],
  [/\\bpepino(?:s)?\\b/i,["Pepino"]],
  [/\\bzanahoria(?:s)?\\b/i,["Zanahoria"]],
  [/\\bpimiento(?:s)?\\b/i,["Pimiento"]],
  [/\\bpatata(?:s)?\\b/i,["Patata"]],
  [/\\barroz\\b/i,["Arroz"]],
  [/\\bcebolla(?:s)?\\b/i,["Cebolla"]],
  [/\\bajo(?:s)?\\b/i,["Ajo"]],
  [/\\btomate(?:s)?\\b/i,["Tomate"]],
  [/\\bpollo\\b/i,["Pollo"]],
  [/\\bchampiñones?\\b/i,["Champiñones"]],
  [/\\baceite\\b/i,["Aceite de oliva"]],
  [/\\bsal\\b/i,["Sal"]],
  [/\\bpimienta\\b/i,["Pimienta","Pimienta negra"]],
  [/\\bpiment[oó]n\\b/i,["Pimentón dulce"]],
  [/\\bmantequilla\\b/i,["Mantequilla"]],
  [/\\baz[uú]car\\b/i,["Azúcar"]]
 ];
 for(const recipe of baseRecipes){
  const method=recipe.steps.join(" ");
  for(const [pattern,names] of checks){
   if(pattern.test(method))assert.ok(recipe.ingredients.some(name=>names.includes(name)),recipe.name+" mentions "+names[0]+" without listing it");
  }
 }
});
test("scaled recipe units change singular and plural correctly",()=>{
 assert.equal(formatRecipeAmount("2 cucharadas","Aceite de oliva",2,4),"1 cucharada de aceite de oliva");
 assert.equal(formatRecipeAmount("2 dientes","Ajo",2,4),"1 diente de ajo");
 assert.equal(formatRecipeAmount("4 unidades (600 g)","Pollo",2,4),"2 unidades de pollo (600 g)");
});
test("fractional produce amounts render grammatical Spanish",()=>{
 assert.equal(formatRecipeAmount("1½ medianos","Tomate",2,4),"¾ tomate mediano");
 assert.equal(formatRecipeAmount("3 medianos","Tomate",2,4),"1½ tomates medianos");
 assert.equal(formatRecipeAmount("2 medianos","Tomate",2,2),"2 tomates medianos");
 assert.equal(formatRecipeAmount("1 mediano","Tomate",2,2),"1 tomate mediano");
 assert.equal(formatRecipeAmount("½ huevo grande","Huevos",2,2),"½ huevo grande");
 assert.equal(formatRecipeAmount("1 huevo grande","Huevos",2,2),"1 huevo grande");
});
test("expanded recipe methods list every seasoning and cooking fat they use",()=>{
 const checks=[
  [/\\baceite\\b/i,["Aceite de oliva","Aceite vegetal"]],
  [/\\bsal\\b/i,["Sal"]],
  [/\\bpimienta\\b/i,["Pimienta negra"]],
  [/\\bpiment[oó]n\\b/i,["Pimentón dulce"]],
  [/\\bmantequilla\\b/i,["Mantequilla"]],
  [/\\baz[uú]car\\b/i,["Azúcar"]]
 ];
 for(const recipe of expandedRecipes.filter(r=>!excludedRecipeIds.has(r.id))){
  const method=recipe.steps.join(" ");
  for(const [pattern,names] of checks){
   if(pattern.test(method))assert.ok(recipe.ingredients.some(name=>names.includes(name)),recipe.name+" mentions "+names[0]+" without listing it");
  }
 }
});
test("ingredient adjective and noun agree in singular and plural",()=>{assert.equal(formatRecipeAmount("1 mediano","Tomate",2,2),"1 tomate mediano");assert.equal(formatRecipeAmount("2 medianos","Tomate",2,2),"2 tomates medianos");});

test("all visible expanded recipes have recipe-specific steps and ingredients with quantities",()=>{
 const visible=expandedRecipes.filter(recipe=>!excludedRecipeIds.has(recipe.id));
 assert.ok(visible.every(recipe=>recipe.steps.length>=4), "Every visible recipe needs at least four steps");
 assert.ok(visible.every(recipe=>recipe.steps.every(step=>step.trim().length>=45)), "Every visible recipe needs complete instructions");
 assert.ok(visible.every(recipe=>recipe.ingredients.every(name=>recipe.amounts?.[name] && recipe.amounts[name]!=="1 unidad")), "No visible recipe may rely on a generic fallback quantity");
});

test("paella valenciana controls the initial water and reduction before adding rice",()=>{
 const paella=recipes.find(r=>r.id==="paella-valenciana");
 assert.ok(paella);
 assert.match(paella.amounts.Agua,/2,6 litros/);
 assert.match(paella.steps.join(" "),/1,2 litros antes de añadir el arroz/i);
});
test("Venezuelan hallacas use a mixed meat filling and list the broth used in the guiso",()=>{
 const hallacas=recipes.find(r=>r.id==="hallacas");
 assert.ok(hallacas);
 for(const name of ["Carne de res","Cerdo","Pollo","Caldo","Caldo de pollo","Hojas de plátano","Onoto","Aceitunas","Alcaparras","Pasas","Hilo de cocina"]) assert.ok(hallacas.ingredients.includes(name),"Hallacas must list "+name);
 assert.match(hallacas.steps.join(" "),/carne de res y el cerdo/i);
 assert.match(hallacas.steps.join(" "),/150 ml de caldo/i);
 assert.match(hallacas.steps.join(" "),/450 ml de caldo de pollo/i);
});
test("curated photos match the dish identity and retain their attribution",()=>{
 assert.match(recipePhotos["frijoles-guisados"].source,/pexels\.com/);
 assert.match(recipePhotos["huevos-pericos"].source,/pexels\.com/);
 assert.match(recipePhotos["huevos-pericos"].source,/30855418/);
 assert.ok(recipePhotos["frijoles-guisados"].credit);
});
