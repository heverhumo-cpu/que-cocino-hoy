import { recipes as baseRecipes, ingredients as baseIngredients, categories as baseCategories } from "../data/recipes.js?v=22";
import { recipePhotos } from "../data/recipe-photos.js?v=45";
import { expandedRecipes, expandedIngredients, expandedCategories } from "../data/recipes-expanded.js?v=35";
import { excludedRecipeIds, curatedRecipes, curatedIngredients } from "../data/recipe-curation.js?v=2";
const recipes=[...baseRecipes,...expandedRecipes].filter(recipe=>!excludedRecipeIds.has(recipe.id)).concat(curatedRecipes);
recipes.forEach(recipe => { const photo = recipePhotos[recipe.id]; if (photo) { recipe.image = photo.url; recipe.photoCredit = photo; } });
// Recomendaciones de portada: selección variada por sesión, no las tres primeras del catálogo.
function chooseHomeFeatured(){
  const eligible=recipes.filter(r=>(r.ingredients?.length||0)>=4&&(r.steps?.length||0)>=4&&(r.time||0)>=20&&!/guarnici[oó]n sencilla|acompa[nñ]amiento|solo .* y /.test(normalizeIngredient(r.description||"")));
  const pool=[...eligible];
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const chosen=[],meals=new Set();
  for(const recipe of pool){
    const meal=(recipe.meal||"Flexible").split(/[·,]/)[0].trim();
    if(!meals.has(meal)){chosen.push(recipe);meals.add(meal);}
    if(chosen.length===3)break;
  }
  for(const recipe of pool){if(chosen.length===3)break;if(!chosen.some(x=>x.id===recipe.id))chosen.push(recipe);}
  return chosen;
}
const homeFeatured=chooseHomeFeatured();
const ingredients=[...baseIngredients,...expandedIngredients,...curatedIngredients].filter((x,i,a)=>a.findIndex(y=>y.name===x.name)===i);
const categories=[...baseCategories,...expandedCategories.filter(x=>!baseCategories.some(y=>y.name===x.name))];
import { normalizeIngredient, scoreRecipe as scorePantryRecipe, rankRecipes, formatRecipeAmount } from "./recipe-matching.js";

const $ = (selector) => document.querySelector(selector);
const readStore = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } };
const state = {
  pantry: new Set(readStore("qch-pantry", [])),
  customIngredients: readStore("qch-custom-ingredients", []),
  favorites: new Set(readStore("qch-favorites", [])),
  plan: readStore("qch-plan", {}),
  shopping: readStore("qch-shopping", []),
  category: "Todas",
  filter: "all",
  query: "",
  servings: 2,
  completedSteps: new Set(),
  pendingDay: null
};
const normalize = normalizeIngredient;
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const save = () => {
  localStorage.setItem("qch-pantry", JSON.stringify([...state.pantry]));
  localStorage.setItem("qch-custom-ingredients", JSON.stringify(state.customIngredients));
  localStorage.setItem("qch-favorites", JSON.stringify([...state.favorites]));
  localStorage.setItem("qch-plan", JSON.stringify(state.plan));
  localStorage.setItem("qch-shopping", JSON.stringify(state.shopping));
};

const pageTargets={inicio:"page-inicio",despensa:"page-despensa",recetas:"page-recetas",plan:"page-plan",compras:"page-compras",asistente:"page-mas",mas:"page-mas",peques:"page-peques"};
function navigateTo(key){
  const target=pageTargets[key]||"page-inicio";
  document.querySelectorAll(".page-view").forEach(page=>{
    const visible=page.id===target;
    page.hidden=!visible;
    page.classList.toggle("active",visible);
    page.setAttribute("aria-hidden",String(!visible));
  });
  document.querySelectorAll(".bottom-nav .nav-item").forEach(button=>{
    const active=pageTargets[button.dataset.go]===target;
    button.classList.toggle("active",active);
    button.setAttribute("aria-current",active?"page":"false");
  });
  window.scrollTo({top:0,behavior:"instant"});
  history.replaceState(null,"","#"+(key==="mas"?"asistente":key));
}
document.querySelector(".bottom-nav")?.addEventListener("click",event=>{
  const button=event.target.closest("[data-go]");
  if(!button)return;
  event.preventDefault();
  event.stopPropagation();
  navigateTo(button.dataset.go);
},{capture:true});

function toast(message) { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2300); }
function allIngredients() { return [...ingredients, ...state.customIngredients.map(name=>({name,emoji:"🥬"}))]; }
function scoreRecipe(recipe) { return scorePantryRecipe(recipe, state.pantry); }
function recipeCard(recipe) {
  const saved=state.favorites.has(recipe.id), score=scoreRecipe(recipe);
  const matchLabel=state.pantry.size? (score.missing.length===0?"¡Tienes todo!":`${score.matched}/${score.total} ingredientes`):recipe.difficulty;
  const missingNote=state.pantry.size&&score.missing.length?`<small class="match-missing">Te falta: ${score.missing.map(escapeHTML).join(", ")}</small>`:"";
  return `<article class="recipe-card"><div class="recipe-photo"><img src="${recipe.image}" alt="${escapeHTML(recipe.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false"><div class="placeholder" hidden>${recipe.emoji}</div><span class="time-tag">◷ ${recipe.time} min</span><button class="save-button ${saved?"saved":""}" data-save="${recipe.id}" aria-label="Guardar receta">${saved?"♥":"♡"}</button><span class="meal-tag meal-${normalize(recipe.meal||"Flexible").replace(/[^a-z]+/g,"-")}">${recipe.meal==="Desayuno"?"☀️":recipe.meal==="Almuerzo"?"🍽️":recipe.meal==="Cena"?"🌙":"✨"} ${escapeHTML(recipe.meal||"Flexible")}</span></div><div class="recipe-info"><span class="recipe-category">${escapeHTML(recipe.category)}</span><h3>${escapeHTML(recipe.name)}</h3><p>${escapeHTML(recipe.description)}</p><div class="recipe-meta"><span>✦ ${matchLabel}</span><span>${recipe.difficulty}</span></div>${missingNote}<button class="text-button open-recipe" data-recipe="${recipe.id}">Ver receta →</button></div></article>`;
}
function recipeMatchesCategory(recipe, category) {
  const selected=normalize(category);
  if(!selected||selected==="todas")return true;
  const meals=String(recipe.meal||"").split(/[·,]/).map(value=>normalize(value.trim()));
  const recipeCategory=normalize(recipe.category||"");
  const country=normalize(recipe.country||"");
  const name=normalize(recipe.name||"");
  const items=(recipe.ingredients||[]).map(normalize);
  if(["desayunos","almuerzos","cenas"].includes(selected))return meals.includes(selected.slice(0,-1));
  if(selected==="polacas")return country.includes("polon")||recipeCategory.includes("polac");
  if(selected==="colombianas")return country.includes("colomb")||recipeCategory.includes("colomb");
  if(selected==="vegetarianas"){
    if(recipeCategory===selected)return true;
    const animalFoods=/\b(carne|pollo|pavo|cerdo|ternera|res|cordero|conejo|pescado|atun|salmon|merluza|gamba|camaron|marisco|chorizo|jamon|tocino|bacon|anchoa|sardina|bacalao)\b/;
    return !items.some(item=>animalFoods.test(item));
  }
  if(selected==="pescados")return recipeCategory===selected||items.some(item=>/\b(pescado|merluza|salmon|atun|bacalao|sardina|trucha|lubina|dorada|gamba|camaron|langostino|marisco)\b/.test(item));
  if(selected==="sopas")return recipeCategory===selected||/\b(sopa|crema|caldo)\b/.test(name);
  if(selected==="postres")return recipeCategory===selected||/\b(postre|tarta|bizcocho|flan|galleta|pudin|arroz con leche)\b/.test(name);
  return recipeCategory===selected||country===selected||recipeCategory.includes(selected);
}
function homeCategoryRecipes(){return recipes.filter(recipe=>recipeMatchesCategory(recipe,state.category));}
function renderCategories() {
  $("#categories").innerHTML=categories.map(c=>`<button class="category-chip ${state.category===c.name?"active":""}" data-category="${escapeHTML(c.name)}" aria-pressed="${state.category===c.name}">${c.emoji} ${escapeHTML(c.name)}</button>`).join("");
}
function renderIngredients(query="") {
  const list=allIngredients().filter(i=>normalize(i.name).includes(normalize(query)));
  $("#ingredientList").innerHTML=list.map(i=>`<button class="ingredient-chip ${state.pantry.has(i.name)?"selected":""}" data-ingredient="${escapeHTML(i.name)}">${i.emoji} ${escapeHTML(i.name)} ${state.pantry.has(i.name)?"✓":""}</button>`).join("") || '<div class="empty-state">No encontramos ese ingrediente. Puedes añadirlo arriba.</div>';
  $("#selectedCount").textContent=`${state.pantry.size} ingrediente${state.pantry.size===1?"":"s"} seleccionado${state.pantry.size===1?"":"s"}`;
}
function visibleRecipes() {
  let list=recipes.filter(r=>recipeMatchesCategory(r,state.category));
  if(state.query){const q=normalize(state.query);list=list.filter(r=>normalize([r.name,r.description,r.category,...r.ingredients].join(" ")).includes(q));}
  if(state.filter==="quick") list=list.filter(r=>r.time<=30);
  if(state.filter==="easy") list=list.filter(r=>r.difficulty==="Fácil");
  if(state.filter==="budget") list=list.filter(r=>r.budget);
  const byPantryMatch=(a,b)=>{
    const left=scoreRecipe(a),right=scoreRecipe(b);
    return right.ratio-left.ratio || right.matched-left.matched || a.time-b.time;
  };
  if(state.filter==="match") list=rankRecipes(list,state.pantry).filter(r=>{const s=scoreRecipe(r);return s.matched>0&&(s.missing.length===0||(s.matched>=2&&s.ratio>=0.5));});
  else if(state.pantry.size) list=rankRecipes(list,state.pantry);
  return list;
}
function renderRecipes() {
  const list=visibleRecipes();
  if(state.filter==="match"&&state.pantry.size){
    const ranked=rankRecipes(list,state.pantry);
    const ready=ranked.filter(r=>scoreRecipe(r).missing.length===0);
    const close=ranked.filter(r=>{const x=scoreRecipe(r);return x.missing.length>0&&x.matched>=2&&x.missing.length<=2&&x.ratio>=0.5;});
    const group=(title,items,subtitle)=>items.length?`<section class="match-group"><div class="match-group-heading"><h3>${title}</h3><p>${subtitle}</p></div><div class="recipe-grid">${items.map(recipeCard).join("")}</div></section>`:"";
    $("#recipeResults").innerHTML=group("Puedes cocinar ahora",ready,"Estas recetas utilizan únicamente ingredientes que ya marcaste.")+group("Con uno o dos ingredientes más",close,"Te indicamos exactamente qué te falta para preparar cada plato.")||'<div class="empty-state">No encontramos recetas con los ingredientes seleccionados. Prueba añadir otro ingrediente o consulta todas las recetas.</div>';
  } else {
    $("#recipeResults").innerHTML=list.map(recipeCard).join("")||'<div class="empty-state">No hay recetas con este filtro. Prueba otra categoría o marca ingredientes.</div>';
  }
  const homeList=homeCategoryRecipes();
  $("#featuredRecipes").innerHTML=homeList.map(recipeCard).join("")||'<div class="empty-state">Todavía no hay recetas en esta categoría. Prueba otra opción.</div>';
  const homeCount=$("#homeRecipeCount");
  if(homeCount)homeCount.textContent=homeList.length+" receta"+(homeList.length===1?"":"s")+" disponibles";
  $("#favoriteResults").innerHTML=[...state.favorites].map(id=>recipes.find(r=>r.id===id)).filter(Boolean).map(recipeCard).join("")||'<div class="empty-state">Aún no tienes recetas guardadas. Pulsa ♡ en cualquier receta para añadirla aquí.</div>';
}
const days = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
function renderPlan() {
  $("#weekPlan").innerHTML=days.map(day=>{
    const ids=state.plan[day]||[];
    return `<article class="day-card"><div class="day-title">${day}</div>${ids.length?ids.map(id=>{const r=recipes.find(x=>x.id===id);return r?`<div class="planned-recipe"><span>${r.emoji} ${escapeHTML(r.name)}</span><button data-remove-plan="${day}" data-id="${id}" aria-label="Quitar del plan">×</button></div>`:"";}).join(""):'<p class="day-empty">Sin recetas todavía</p>'}<button class="day-add" data-plan-day="${day}">＋ Añadir receta</button></article>`;
  }).join("");
}
function renderShopping() {
  const pending=state.shopping.filter(item=>!item.checked).length;
  $("#shoppingCount").textContent=`${pending} producto${pending===1?"":"s"} pendiente${pending===1?"":"s"}`;
  $("#shoppingItems").innerHTML=state.shopping.length?state.shopping.map(item=>`<label class="shopping-item ${item.checked?"checked":""}"><input type="checkbox" data-check-shopping="${item.id}" ${item.checked?"checked":""}><span>${escapeHTML(item.name)}</span><button type="button" data-remove-shopping="${item.id}" aria-label="Eliminar ${escapeHTML(item.name)}">×</button></label>`).join(""):'<div class="empty-state">Tu lista está vacía. Desde una receta puedes añadir los ingredientes que te falten.</div>';
}
function renderAll() { renderCategories();renderIngredients($("#ingredientSearch").value);renderRecipes();renderPlan();renderShopping(); }
function addShoppingItem(name) {
  const clean=name.trim(); if(!clean)return;
  if(state.shopping.some(item=>normalize(item.name)===normalize(clean))){toast("Ese producto ya está en tu lista");return;}
  state.shopping.push({id:crypto.randomUUID?.()||String(Date.now()),name:clean,checked:false});save();renderShopping();
}
function addMissingToShopping(recipe) {
  const missing=scoreRecipe(recipe).missing;
  if(!missing.length){toast("¡Ya tienes todos los ingredientes!");return;}
  let added=0;
  missing.forEach(name=>{if(!state.shopping.some(item=>normalize(item.name)===normalize(name))){state.shopping.push({id:crypto.randomUUID?.()||String(Date.now()+added),name,checked:false});added++;}});
  save();renderShopping();
  $("#recipeDialog").close();
  navigateTo("compras");
  toast(added?`${added} productos añadidos a la compra`:"Esos productos ya estaban en tu lista");
}
function showRecipe(id) {
  const r=recipes.find(x=>x.id===id);if(!r)return;
  const baseServings=Number(r.servings)||2;
  state.servings=baseServings;state.completedSteps.clear();
  const score=scoreRecipe(r);
  $("#recipeDetail").innerHTML=`<div class="detail-image"><img src="${r.image}" alt="${escapeHTML(r.name)}" onerror="this.style.display='none'">${r.photoCredit?`<small class="photo-credit">Fotografía: ${escapeHTML(r.photoCredit.credit)} · <a href="${r.photoCredit.source}" target="_blank" rel="noopener">Ver original</a></small>`:""}</div><div class="detail-content"><span class="eyebrow">${escapeHTML(r.category)} · ${escapeHTML(r.meal||"Flexible")} · ${r.time} MIN · ${escapeHTML(r.difficulty.toUpperCase())}</span><h2>${escapeHTML(r.name)}</h2><p class="muted">${escapeHTML(r.description)}</p><div class="servings-control"><span>Porciones</span><button data-servings="-1" aria-label="Menos porciones">−</button><b id="servingsValue">${baseServings}</b><button data-servings="1" aria-label="Más porciones">＋</button></div><p class="muted servings-note">Al cambiar las porciones se ajustan las cantidades de ingredientes; los pasos conservan las cantidades de referencia de la receta original.</p><h3>Ingredientes</h3><ul id="detailIngredients">${renderIngredientAmounts(r,baseServings)}</ul><div class="missing-box"><b>${score.missing.length? "Te falta comprar:":"¡Tienes todo para esta receta!"}</b><p>${score.missing.length?score.missing.map(escapeHTML).join(", "):"Puedes empezar a cocinar."}</p><button class="secondary-button" data-add-missing="${r.id}">＋ Añadir faltantes a compras</button></div><h3>Preparación paso a paso</h3><div class="cooking-progress"><span id="stepProgress">0 de ${r.steps.length} pasos completados</span><div class="progress-track"><span id="stepProgressBar"></span></div></div><ol class="cooking-steps">${r.steps.map((step,i)=>`<li><label><input type="checkbox" data-step="${i}"><span>${escapeHTML(step)}</span></label></li>`).join("")}</ol>${`<aside class="recipe-recommendations"><h3>Recomendaciones</h3><ul>${recipeRecommendations(r).map(item=>`<li>${escapeHTML(item)}</li>`).join("")}</ul></aside>`}<div class="detail-actions"><select id="planDay" aria-label="Día para planificar">${days.map(day=>`<option value="${day}">${day}</option>`).join("")}</select><button class="primary-button" data-plan-recipe="${r.id}">＋ Añadir al menú</button><button class="secondary-button" data-save="${r.id}">${state.favorites.has(r.id)?"♥ Guardada":"♡ Guardar"}</button></div></div>`;
  $("#recipeDialog").showModal();
}
function recipeRecommendations(recipe) {
  if(Array.isArray(recipe.recommendations)&&recipe.recommendations.length)return recipe.recommendations;
  const names=(recipe.ingredients||[]).join(" ").toLowerCase();
  const notes=[];
  if(/pollo|pavo|ave|pechuga/.test(names))notes.push("Manipula las aves crudas por separado y comprueba que el centro alcance 74 °C.");
  if(/cerdo|carne molida|carne de res|ternera/.test(names))notes.push("Dora la carne sin amontonar la sartén y comprueba que esté completamente cocinada antes de servir.");
  if(/pescado|salm[oó]n|gambas|mejillones|calamar/.test(names))notes.push("Mantén el pescado y el marisco refrigerados hasta cocinarlos y evita prolongar la cocción.");
  if(/garbanzos|alubias|frijoles|lentejas/.test(names))notes.push("Si utilizas legumbres secas, cuécelas por completo antes de incorporarlas; las ya cocidas deben enjuagarse y escurrirse.");
  if(/arroz|pasta|fideos|cusc[uú]s/.test(names))notes.push("Comprueba la textura antes de terminar la cocción y reserva un poco del líquido si necesitas ajustar la humedad.");
  if(/harina|masa|pan rallado/.test(names))notes.push("Mide los ingredientes secos y añade los líquidos gradualmente para conseguir la textura adecuada.");
  if(!notes.length)notes.push("Prepara y mide todos los ingredientes antes de empezar; ajusta la sazón al final.");
  return notes;
}
function renderIngredientAmounts(recipe,servings) {
  const baseServings=Number(recipe.servings)||2;
  return recipe.ingredients.map(name=>`<li>${escapeHTML(formatRecipeAmount(recipe.amounts?.[name],name,servings,baseServings))}</li>`).join("");
}
function updateStepProgress() {
  const total=$("#recipeDetail .cooking-steps")?.querySelectorAll("[data-step]").length||0;
  const done=state.completedSteps.size;
  if($("#stepProgress"))$("#stepProgress").textContent=`${done} de ${total} pasos completados`;
  if($("#stepProgressBar"))$("#stepProgressBar").style.width=total?`${done/total*100}%`:"0%";
}

/* Visor de fotografías: ampliar al tocar sin abrir la ficha de receta */
function ensurePhotoViewer(){
  let dialog=$("#photoViewer");
  if(dialog)return dialog;
  dialog=document.createElement("dialog");
  dialog.id="photoViewer";
  dialog.className="photo-viewer";
  dialog.setAttribute("aria-label","Fotografía ampliada");
  dialog.innerHTML='<button type="button" class="photo-viewer-close" aria-label="Cerrar fotografía">×</button><img class="photo-viewer-image" alt=""><p class="photo-viewer-caption"></p><span class="photo-viewer-hint">Toca fuera de la imagen para cerrar</span>';
  document.body.append(dialog);
  dialog.querySelector(".photo-viewer-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
  return dialog;
}
function openPhotoViewer(source){
  if(!source||!source.src)return;
  const dialog=ensurePhotoViewer();
  const image=dialog.querySelector(".photo-viewer-image");
  image.src=source.currentSrc||source.src;
  image.alt=source.alt||"Fotografía de la receta";
  dialog.querySelector(".photo-viewer-caption").textContent=source.alt||"";
  if(!dialog.open)dialog.showModal();
}
document.addEventListener("click",event=>{
  if(event.target.closest(".photo-credit a"))return;
  const photo=event.target.closest(".recipe-photo img,.detail-image img,.baby-recipe-art img,.baby-detail-image img");
  if(!photo||photo.hidden||photo.style.display==="none")return;
  event.preventDefault();
  event.stopPropagation();
  openPhotoViewer(photo);
},true);

document.addEventListener("click",event=>{
  const ingredient=event.target.closest("[data-ingredient]");
  if(ingredient){const name=ingredient.dataset.ingredient;state.pantry.has(name)?state.pantry.delete(name):state.pantry.add(name);save();renderIngredients($("#ingredientSearch").value);renderRecipes();return;}
  const category=event.target.closest("[data-category]");
  if(category){state.category=category.dataset.category;renderCategories();renderRecipes();return;}
  const filter=event.target.closest("[data-filter]");
  if(filter){state.filter=filter.dataset.filter;document.querySelectorAll(".filter-chip").forEach(button=>button.classList.toggle("active",button===filter));renderRecipes();return;}
  const saveButton=event.target.closest("[data-save]");
  if(saveButton){const id=saveButton.dataset.save;state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);save();renderRecipes();if($("#recipeDialog").open){const r=recipes.find(x=>x.id===id);const button=$("#recipeDetail [data-save]");if(button)button.textContent=state.favorites.has(id)?"♥ Guardada":"♡ Guardar";}toast(state.favorites.has(id)?"Receta guardada":"Eliminada de guardadas");return;}
  const open=event.target.closest("[data-recipe]");
  if(open){showRecipe(open.dataset.recipe);return;}
  const go=event.target.closest("[data-go]");
  if(go){navigateTo(go.dataset.go);return;}
  const missing=event.target.closest("[data-add-missing]");
  if(missing){const r=recipes.find(x=>x.id===missing.dataset.addMissing);if(r)addMissingToShopping(r);return;}
  const servings=event.target.closest("[data-servings]");
  if(servings){state.servings=Math.max(1,Math.min(12,state.servings+Number(servings.dataset.servings)));$("#servingsValue").textContent=state.servings;const r=recipes.find(x=>x.id===$("#recipeDetail [data-add-missing]")?.dataset.addMissing);if(r)$("#detailIngredients").innerHTML=renderIngredientAmounts(r,state.servings);return;}
  const plan=event.target.closest("[data-plan-recipe]");
  if(plan){const id=plan.dataset.planRecipe;const day=$("#planDay").value;state.plan[day]=[...(state.plan[day]||[]),id];save();renderPlan();$("#recipeDialog").close();toast("Receta añadida al menú del "+day);return;}
  const day=event.target.closest("[data-plan-day]");
  if(day){state.pendingDay=day.dataset.planDay;$("#recipeDetail").innerHTML=`<div class="detail-content"><span class="eyebrow">PLAN SEMANAL</span><h2>Añadir al ${state.pendingDay}</h2><p class="muted">Elige una receta para ese día.</p><div class="picker-list">${recipes.map(r=>`<button class="picker-option" data-choose-plan="${r.id}"><span>${r.emoji} ${escapeHTML(r.name)}</span><small>${r.time} min · ${r.category}</small></button>`).join("")}</div></div>` ;$("#recipeDialog").showModal();return;}
  const choose=event.target.closest("[data-choose-plan]");
  if(choose&&state.pendingDay){const id=choose.dataset.choosePlan;state.plan[state.pendingDay]=[...(state.plan[state.pendingDay]||[]),id];save();renderPlan();$("#recipeDialog").close();toast("Receta añadida al menú del "+state.pendingDay);state.pendingDay=null;return;}
  const remove=event.target.closest("[data-remove-plan]");
  if(remove){state.plan[remove.dataset.removePlan]=(state.plan[remove.dataset.removePlan]||[]).filter(id=>id!==remove.dataset.id);save();renderPlan();return;}
  const removeShopping=event.target.closest("[data-remove-shopping]");
  if(removeShopping){state.shopping=state.shopping.filter(item=>item.id!==removeShopping.dataset.removeShopping);save();renderShopping();return;}
});
document.addEventListener("change",event=>{
  const step=event.target.closest("[data-step]");
  if(step){const n=Number(step.dataset.step);step.checked?state.completedSteps.add(n):state.completedSteps.delete(n);step.closest("li").classList.toggle("step-done",step.checked);updateStepProgress();const total=$("#recipeDetail .cooking-steps")?.querySelectorAll("[data-step]").length||0;if(total>0&&state.completedSteps.size===total){toast("¡Lo lograste! Limón está orgulloso de ti 🍋");const lm=document.querySelector("#limon-widget .limon-message"),lp=document.querySelector("#limon-widget .limon-panel"),lb=document.querySelector("#limon-widget .limon-launcher");if(lm)lm.textContent="¡Todos los pasos completados! Has cocinado hasta el final. ¡Qué orgullo! 🍋";if(lp)lp.hidden=false;if(lb)lb.setAttribute("aria-expanded","true");}return;}
  const shopping=event.target.closest("[data-check-shopping]");
  if(shopping){const item=state.shopping.find(x=>x.id===shopping.dataset.checkShopping);if(item)item.checked=shopping.checked;save();renderShopping();}
});
$("#ingredientSearch").addEventListener("input",event=>renderIngredients(event.target.value));
$("#recipeSearch").addEventListener("input",event=>{state.query=event.target.value;renderRecipes();});
$("#surpriseMe").addEventListener("click",()=>{const pool=visibleRecipes();const chosen=pool[Math.floor(Math.random()*pool.length)]||recipes[Math.floor(Math.random()*recipes.length)];showRecipe(chosen.id);});
$("#clearPantry").addEventListener("click",()=>{state.pantry.clear();save();renderIngredients($("#ingredientSearch").value);renderRecipes();toast("Despensa limpiada");});
$("#addIngredient").addEventListener("click",()=>{const input=$("#customIngredient"),name=input.value.trim();if(!name)return;if(allIngredients().some(item=>normalize(item.name)===normalize(name))){toast("Ese ingrediente ya existe");return;}state.customIngredients.push(name);state.pantry.add(name);input.value="";save();renderIngredients($("#ingredientSearch").value);renderRecipes();toast("Ingrediente añadido a tu despensa");});
$("#customIngredient").addEventListener("keydown",event=>{if(event.key==="Enter")$("#addIngredient").click();});
$("#findRecipes").addEventListener("click",()=>{if(!state.pantry.size){toast("Selecciona al menos un ingrediente");return;}state.filter="match";document.querySelectorAll(".filter-chip").forEach(button=>button.classList.toggle("active",button.dataset.filter==="match"));$("#resultsTitle").textContent="Recetas con lo que tienes";$("#resultsSubtitle").textContent="Primero verás las recetas que aprovechan más ingredientes de tu despensa.";renderRecipes();navigateTo("recetas");});
$("#shoppingInput").addEventListener("keydown",event=>{if(event.key==="Enter")$("#addShopping").click();});
$("#addShopping").addEventListener("click",()=>{addShoppingItem($("#shoppingInput").value);$("#shoppingInput").value="";});
$("#clearChecked").addEventListener("click",()=>{state.shopping=state.shopping.filter(item=>!item.checked);save();renderShopping();toast("Productos marcados eliminados");});
$("#closeDialog").addEventListener("click",()=>$("#recipeDialog").close());
$("#recipeDialog").addEventListener("click",event=>{if(event.target===$("#recipeDialog"))$("#recipeDialog").close();});
$("#recipeDetail").addEventListener("change",event=>{if(event.target.matches("[data-step]"))updateStepProgress();});
$("#todayLabel").textContent=new Intl.DateTimeFormat(window.QCH_LOCALE?.language||"es",{weekday:"short",day:"numeric",month:"short"}).format(new Date());
renderAll();
navigateTo("inicio");
if("serviceWorker" in navigator && location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(console.warn));
// Instalación PWA: Android usa el diálogo nativo; iOS recibe instrucciones de Safari.
let installPrompt = null;
const installButton = $("#installButton");
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;
const isSafari = /^((?!chrome|crios|android|edg|opr|firefox).)*safari/i.test(navigator.userAgent);

function hideInstallButton() {
  installButton.hidden = true;
  installButton.setAttribute("aria-hidden", "true");
}
function showInstallButton() {
  installButton.hidden = false;
  installButton.removeAttribute("aria-hidden");
}
function showIOSInstallHelp() {
  const existing = document.getElementById("iosInstallDialog");
  if (existing) { existing.showModal(); return; }
  const dialog = document.createElement("dialog");
  dialog.id = "iosInstallDialog";
  dialog.className = "install-dialog";
  dialog.setAttribute("aria-labelledby", "iosInstallTitle");
  const content = isSafari
    ? `<div class="install-dialog-icon" aria-hidden="true">📲</div>
       <h2 id="iosInstallTitle">Instala ¿Qué Cocino Hoy?</h2>
       <ol><li>En Safari, pulsa <strong>Compartir</strong> <span class="share-symbol" aria-label="Compartir">↑</span> en la barra inferior.</li>
       <li>Desplázate y selecciona <strong>Añadir a pantalla de inicio</strong>.</li>
       <li>Confirma pulsando <strong>Añadir</strong>.</li></ol>
       <p>La app aparecerá junto a tus otras aplicaciones y podrás abrirla desde su icono.</p>`
    : `<div class="install-dialog-icon" aria-hidden="true">🧭</div>
       <h2 id="iosInstallTitle">Abre esta página en Safari</h2>
       <p>Para instalar ¿Qué Cocino Hoy? en tu iPhone o iPad, abre esta misma dirección en <strong>Safari</strong>.</p>
       <ol><li>Pulsa <strong>Compartir</strong>.</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Confirma con <strong>Añadir</strong>.</li></ol>`;
  dialog.innerHTML = `${content}<button type="button" class="primary-button install-dialog-close">Entendido</button>`;
  document.body.append(dialog);
  dialog.querySelector(".install-dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.showModal();
}
if (isStandalone) {
  hideInstallButton();
} else if (isIOS) {
  showInstallButton();
}
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  if (!isStandalone) showInstallButton();
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  hideInstallButton();
});
installButton.addEventListener("click", async () => {
  if (isStandalone) { hideInstallButton(); return; }
  if (isIOS) { showIOSInstallHelp(); return; }
  if (installPrompt) {
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    if (choice?.outcome === "accepted") hideInstallButton();
    return;
  }
  toast("Busca «Instalar aplicación» o «Añadir a pantalla de inicio» en el menú del navegador.");
});


/* LIMÓN · compañero interactivo de cocina */
function initLimon(){
  if(document.getElementById("limon-widget"))return;
  const widget=document.createElement("section");
  widget.id="limon-widget";widget.className="limon-widget";
  widget.innerHTML=[
    '<div class="limon-panel" id="limon-panel" hidden aria-labelledby="limon-title">',
    '<div class="limon-panel-head"><img src="./assets/limon-mascota.svg" alt=""><div><span class="eyebrow">TU COMPAÑERO DE COCINA</span><h2 id="limon-title">¡Hola! Soy Limón</h2></div><button class="limon-close" type="button" aria-label="Cerrar">×</button></div>',
    '<p class="limon-message" id="limon-message" aria-live="polite">Estoy aquí para ayudarte a encontrar algo rico.</p>',
    '<div class="limon-actions"><button type="button" data-limon-action="idea">🍽️ Dame una idea</button><button type="button" data-limon-action="pantry">🧺 ¿Qué hago con mi despensa?</button><button type="button" data-limon-action="tip">💡 Un consejo de cocina</button></div>',
    '<div class="limon-result" id="limon-result" hidden></div><p class="limon-signoff">Poquito a poco, ¡y a disfrutar! <span>🍋</span></p></div>',
    '<button class="limon-launcher" type="button" aria-expanded="false" aria-controls="limon-panel" aria-label="Hablar con Limón"><span class="limon-launcher-glow"></span><img src="./assets/limon-mascota.svg" alt=""><span class="limon-launcher-dot"></span></button>'
  ].join("");
  document.body.append(widget);
  const panel=widget.querySelector("#limon-panel"),launcher=widget.querySelector(".limon-launcher");
  const message=widget.querySelector("#limon-message"),result=widget.querySelector("#limon-result");
  const tips=[
    "Lee todos los ingredientes antes de empezar. Tenerlos listos hace que cocinar sea mucho más fácil.",
    "Añade el agua poco a poco cuando prepares masas: cada harina absorbe distinto.",
    "Prueba y ajusta la sal al final; así tienes más control sobre el sabor.",
    "Deja que la sartén se caliente antes de añadir los ingredientes que quieras dorar.",
    "Organiza primero los ingredientes y utensilios. ¡Menos carreras por la cocina!"
  ];
  let lastTip=-1;
  function open(){panel.hidden=false;launcher.setAttribute("aria-expanded","true");message.textContent=getGreeting();result.hidden=true;}
  function close(){panel.hidden=true;launcher.setAttribute("aria-expanded","false");}
  function getGreeting(){
    const page=location.hash.replace("#","");
    if(page==="despensa")return state.pantry.size?"Veo que tienes "+state.pantry.size+" ingredientes seleccionados. ¡Vamos a sacarles partido!":"¡Vamos a revisar tu despensa! Marca lo que tienes y buscamos ideas.";
    if(page==="plan")return "Una semana organizada empieza con una receta que te apetezca. ¿Buscamos inspiración?";
    if(page==="compras")return "¡A la lista! Revisa lo que te falta y evita comprar dos veces lo mismo.";
    if(page==="peques")return "En Pequeños Comensales encontrarás ideas para explorar sabores con calma. Consulta siempre las recomendaciones de seguridad.";
    if(page==="recetas")return "Tengo muchas ideas guardadas. ¿Buscamos una que encaje con lo que tienes?";
    return "¡Hola, cocinillas! ¿Qué te apetece preparar hoy?";
  }
  function showSuggestion(recipe,score){
    result.hidden=false;
    const image=escapeHTML(recipe.image||"");
    const name=escapeHTML(recipe.name),id=escapeHTML(recipe.id);
    const missing=score.missing.length===0?"Tienes los ingredientes principales":"Te faltan: "+score.missing.slice(0,3).map(escapeHTML).join(", ");
    result.innerHTML='<div class="limon-recipe-suggestion"><img src="'+image+'" alt="" loading="lazy"><div><b>'+name+'</b><span>⏱ '+(Number(recipe.time)||"—")+' min · '+escapeHTML(recipe.difficulty||"")+'</span><small>'+missing+'</small></div></div><button type="button" class="limon-open-recipe" data-limon-recipe="'+id+'">Ver esta receta →</button>';
  }
  function suggest(usePantry){
    let pool=[...recipes];
    if(usePantry&&state.pantry.size){
      pool=pool.map(recipe=>({recipe:recipe,score:scoreRecipe(recipe)}))
        .sort((a,b)=>a.score.missing.length-b.score.missing.length||b.score.matched-a.score.matched)
        .slice(0,8).map(x=>x.recipe);
      const best=pool[0];
      if(best){
        const score=scoreRecipe(best);
        message.textContent=score.missing.length===0?"¡Mira qué bien! Con lo que tienes puedes preparar "+best.name+".":"Se me ocurre "+best.name+". Ya tienes "+score.matched+" de "+score.total+" ingredientes principales.";
        showSuggestion(best,score);return;
      }
    }
    const eligible=pool.filter(r=>(r.steps?.length||0)>=3);
    const chosen=eligible[Math.floor(Math.random()*eligible.length)]||recipes[0];
    message.textContent="¿Qué tal "+chosen.name+"? Puede ser una buena idea para hoy.";
    showSuggestion(chosen,scoreRecipe(chosen));
  }
  function showTip(){
    let next=Math.floor(Math.random()*tips.length);
    if(tips.length>1&&next===lastTip)next=(next+1)%tips.length;
    lastTip=next;result.hidden=false;
    result.innerHTML='<div class="limon-tip"><span>✦</span><p>'+tips[next]+'</p></div>';
    message.textContent="Te comparto un pequeño truco que puede hacerte la cocina más fácil.";
  }
  launcher.addEventListener("click",()=>panel.hidden?open():close());
  widget.querySelector(".limon-close").addEventListener("click",close);
  widget.addEventListener("click",event=>{
    const action=event.target.closest("[data-limon-action]");
    if(action){if(action.dataset.limonAction==="idea")suggest(false);if(action.dataset.limonAction==="pantry")suggest(true);if(action.dataset.limonAction==="tip")showTip();return;}
    const recipeButton=event.target.closest("[data-limon-recipe]");
    if(recipeButton){close();showRecipe(recipeButton.dataset.limonRecipe);}
  });
  const hero=document.querySelector(".hero-art");
  if(hero){
    hero.setAttribute("role","button");hero.setAttribute("tabindex","0");hero.setAttribute("aria-label","Abrir asistente de Limón");
    hero.addEventListener("click",event=>{if(event.target.closest(".hero-mascot,.mascot-note,.floating"))open();});
    hero.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();open();}});
  }
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!panel.hidden)close();});
}
initLimon();
