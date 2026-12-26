import { recipes as baseRecipes } from "../data/recipes.js";
import { expandedRecipes } from "../data/recipes-expanded.js";
import { formatRecipeAmount } from "./recipe-matching.js";
const recipes=[...baseRecipes,...expandedRecipes];
const $=s=>document.querySelector(s), read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, write=(k,v)=>localStorage.setItem(k,JSON.stringify(v)), money=n=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"PLN"}).format(n);
const expiry=read("qch-expiry",[]), prices=read("qch-prices",{});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderExpiry(){const box=$("#expiryList");if(!box)return;const now=new Date();now.setHours(0,0,0,0);box.innerHTML=expiry.length?expiry.sort((a,b)=>a.date.localeCompare(b.date)).map(x=>{const days=Math.ceil((new Date(x.date+"T00:00:00")-now)/86400000);const label=days<0?"Caducado":days===0?"Vence hoy":days<=3?"Consumir pronto":days+" días";return '<div class="lab-row"><span>'+esc(x.name)+'<small>'+label+' · '+new Date(x.date+"T00:00:00").toLocaleDateString("es")+'</small></span><button data-expiry-remove="'+x.id+'" aria-label="Eliminar">×</button></div>'}).join(""):'<p class="lab-note">Aún no has registrado alimentos.</p>'}
function fillRecipeSelects(){["#costRecipe","#nutritionRecipe"].forEach(sel=>$(sel).innerHTML=recipes.map(r=>'<option value="'+r.id+'">'+esc(r.name)+'</option>').join(""))}
function cost(){const r=recipes.find(x=>x.id===$("#costRecipe").value);if(!r)return;const box=$("#costBreakdown");box.innerHTML=r.ingredients.map(n=>'<label class="lab-row"><span>'+esc(n)+'</span><span><input class="price-input" type="number" min="0" step=".01" data-price="'+esc(n)+'" value="'+(prices[n]??"")+'" placeholder="zł por ingrediente"></span></label>').join("");calcCost()}
function calcCost(){const r=recipes.find(x=>x.id===$("#costRecipe").value);if(!r)return;let sum=0,complete=true;r.ingredients.forEach(n=>{const v=prices[n];if(v===undefined||v==="")complete=false;else sum+=Number(v)});$("#costTotal").textContent=complete?"Coste estimado de ingredientes: "+money(sum):"Completa los precios para calcular el total."}
function nutrition(){const r=recipes.find(x=>x.id===$("#nutritionRecipe").value);if(!r)return;const n=r.ingredients.map(x=>x.toLowerCase());let kcal=120,protein=4,carbs=14,fat=4;for(const x of n){if(/pollo|carne|huevo/.test(x)){kcal+=130;protein+=24;fat+=5}else if(/arroz|pasta|patata|pan|avena|ma[ií]z/.test(x)){kcal+=110;carbs+=23}else if(/queso|crema|aceite|aguacate/.test(x)){kcal+=90;fat+=9}else{kcal+=22;carbs+=4}}const vals=[["🔥",Math.round(kcal),"kcal"],["💪",Math.round(protein),"g proteína"],["🌾",Math.round(carbs),"g carbohidratos"],["🥑",Math.round(fat),"g grasas"]];$("#nutritionResult").innerHTML=vals.map(v=>'<div class="nutrition-item"><b>'+v[0]+' '+v[1]+'</b><small>'+v[2]+'</small></div>').join("")}
function currentRecipe(){const detail=$("#recipeDetail");const id=detail?.querySelector("[data-add-missing]")?.dataset.addMissing;return recipes.find(r=>r.id===id)}
$("#addExpiry").addEventListener("click",()=>{const name=$("#expiryName").value.trim(),date=$("#expiryDate").value;if(!name||!date){alert("Escribe el alimento y su fecha.");return}expiry.push({id:Date.now().toString(),name,date});write("qch-expiry",expiry);$("#expiryName").value="";$("#expiryDate").value="";renderExpiry()});
$("#expiryList").addEventListener("click",e=>{const b=e.target.closest("[data-expiry-remove]");if(!b)return;const i=expiry.findIndex(x=>x.id===b.dataset.expiryRemove);if(i>=0)expiry.splice(i,1);write("qch-expiry",expiry);renderExpiry()});
$("#costRecipe").addEventListener("change",cost);$("#costBreakdown").addEventListener("input",e=>{if(!e.target.matches("[data-price]"))return;prices[e.target.dataset.price]=e.target.value;write("qch-prices",prices);calcCost()});
$("#nutritionRecipe").addEventListener("change",nutrition);
$("#familyApply").addEventListener("click",()=>{const servings=Math.max(1,Math.min(20,Number($("#familyServings").value)||1));const r=currentRecipe();if(!r){$("#familyResult").textContent="Abre primero una receta para ajustar sus cantidades.";return}const ul=$("#recipeDetail #detailIngredients");if(!ul)return;const baseServings=Number(r.servings)||2;ul.innerHTML=r.ingredients.map(name=>"<li>"+esc(formatRecipeAmount(r.amounts?.[name],name,servings,baseServings))+"</li>").join("");const val=$("#servingsValue");if(val)val.textContent=servings;$("#familyResult").textContent="Cantidades actualizadas para "+servings+" personas en la receta abierta."});
$("#chefSuggest").addEventListener("click",()=>{const pantry=read("qch-pantry",[]);const exp=expiry.filter(x=>(new Date(x.date)-new Date())/86400000<4).map(x=>x.name);const available=new Set([...pantry,...exp].map(x=>x.toLowerCase()));const ranked=recipes.map(r=>({r,score:r.ingredients.filter(x=>available.has(x.toLowerCase())).length})).sort((a,b)=>b.score-a.score);const best=ranked[0];$("#chefResult").innerHTML=best&&best.score?'<b>Mi propuesta: '+esc(best.r.name)+'</b><p>Aprovechas '+best.score+' ingredientes de los que has registrado. Te faltan: '+esc(best.r.ingredients.filter(x=>!available.has(x.toLowerCase())).join(", ")||"ninguno")+'.</p><button class="secondary-button" data-open-chef="'+best.r.id+'">Ver receta</button>':'Añade ingredientes a tu despensa para recibir una sugerencia.'});
$("#chefResult").addEventListener("click",e=>{const b=e.target.closest("[data-open-chef]");if(b)document.querySelector('[data-recipe="'+b.dataset.openChef+'"]')?.click()});
$("#voiceRead").addEventListener("click",()=>{const r=currentRecipe();if(!r){$("#voiceStatus").textContent="Abre primero la ficha de una receta.";return}if(!("speechSynthesis" in window)){ $("#voiceStatus").textContent="Este navegador no admite lectura de voz.";return}speechSynthesis.cancel();const text=r.steps.map((s,i)=>"Paso "+(i+1)+". "+s).join(". ");const utter=new SpeechSynthesisUtterance(text);utter.lang="es-ES";utter.rate=.9;utter.onend=()=>$("#voiceStatus").textContent="Has terminado todos los pasos.";speechSynthesis.speak(utter);$("#voiceStatus").textContent="Leyendo "+r.name});
$("#voicePause").addEventListener("click",()=>{speechSynthesis.pause();$("#voiceStatus").textContent="Lectura pausada."});$("#voiceStop").addEventListener("click",()=>{speechSynthesis.cancel();$("#voiceStatus").textContent="Lectura detenida."});
$("#foodPhoto").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f);$("#photoPreview").innerHTML='<img alt="Foto seleccionada de alimentos" src="'+url+'"><span>'+esc(f.name)+'</span>'});
$("#savePhotoIngredients").addEventListener("click",()=>{const field=$("#photoIngredients"),names=field.value.split(",").map(x=>x.trim()).filter(Boolean);if(!names.length){alert("Escribe los ingredientes separados por comas.");return}const pantry=read("qch-pantry",[]);names.forEach(n=>{if(!pantry.some(x=>x.toLowerCase()===n.toLowerCase()))pantry.push(n)});write("qch-pantry",pantry);field.value="";alert("Ingredientes añadidos a tu despensa. Actualiza la página para verlos.");});
document.querySelectorAll("[data-world]").forEach(b=>b.addEventListener("click",()=>{const sets={"Colombiana":["Arroz con pollo casero","Frijoles guisados","Arepas caseras de maíz"],"Polaca":["Sopa casera de verduras","Tortilla de patata"],"Mexicana":["Frijoles guisados","Arepas caseras de maíz"],"Italiana":["Pasta con tomate y ajo","Pasta cremosa con champiñones"],"Internacional":recipes.slice(0,5).map(x=>x.name)};$("#worldResults").innerHTML=(sets[b.dataset.world]||[]).map(name=>{const r=recipes.find(x=>x.name===name);return r?'<button class="picker-option" data-world-recipe="'+r.id+'">'+esc(r.name)+' →</button>':'<p>'+esc(name)+'</p>'}).join("")+'<small class="lab-note">Selección inicial de recetas disponibles; se ampliará el recetario tradicional de cada país.</small>'}));
$("#worldResults").addEventListener("click",e=>{const b=e.target.closest("[data-world-recipe]");if(b)document.querySelector('[data-recipe="'+b.dataset.worldRecipe+'"]')?.click()});
renderExpiry();fillRecipeSelects();cost();nutrition();


// Integración segura con Cloudflare Workers AI
const QCH_AI_API = "https://que-cocino-hoy-ai.cze-amigo-hever.workers.dev";
let qchPhotoData = "";

async function qchCompressPhoto(file) {
  if (!file.type.startsWith("image/")) throw new Error("El archivo debe ser una imagen.");
  if (file.size > 15 * 1024 * 1024) throw new Error("La foto supera los 15 MB. Elige una imagen más pequeña.");
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.78);
}

$("#foodPhoto").addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;
  qchPhotoData = "";
  $("#identifyPhoto").disabled = true;
  $("#photoAiStatus").textContent = "Preparando la fotografía…";
  try {
    qchPhotoData = await qchCompressPhoto(file);
    $("#identifyPhoto").disabled = false;
    $("#photoAiStatus").textContent = "Foto lista. Pulsa «Identificar con IA» para reconocer los alimentos.";
  } catch (error) {
    $("#photoAiStatus").textContent = error.message || "No se pudo preparar la fotografía.";
  }
});

$("#identifyPhoto").addEventListener("click", async () => {
  if (!qchPhotoData) return;
  const button = $("#identifyPhoto");
  button.disabled = true;
  button.textContent = "Analizando…";
  $("#photoAiStatus").textContent = "La IA está examinando la imagen. Puede tardar unos segundos.";
  try {
    const response = await fetch(QCH_AI_API + "/api/identify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: qchPhotoData,
        question: "Identifica los alimentos e ingredientes visibles. Devuelve únicamente sus nombres en español, separados por comas. No inventes alimentos que no se vean claramente."
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudo analizar la imagen.");
    const detected = Array.isArray(data.ingredients)
      ? data.ingredients.map(item => typeof item === "string" ? item : item?.name).filter(Boolean)
      : [];
    const answer = detected.length ? detected.join(", ") : String(data.answer || "").trim();
    $("#photoIngredients").value = answer;
    $("#photoAiStatus").textContent = answer
      ? (detected.length
          ? "La IA encontró " + detected.length + " alimento(s). Revisa los nombres y corrige lo que haga falta antes de guardarlos."
          : "La IA describió la imagen. Revisa el resultado y escribe los alimentos que quieras guardar.")
      : "No se pudo obtener una identificación. Prueba con una foto más cercana, enfocada y con buena luz.";
  } catch (error) {
    $("#photoAiStatus").textContent = error.message || "No se pudo conectar con el servicio de IA.";
  } finally {
    button.disabled = false;
    button.textContent = "✨ Identificar con IA";
  }
});

$("#chefSuggest").addEventListener("click", async () => {
  const pantry = read("qch-pantry", []);
  const expiring = expiry
    .filter(item => (new Date(item.date + "T00:00:00") - new Date()) / 86400000 < 4)
    .map(item => item.name);
  const ingredients = [...new Set([...pantry, ...expiring])];
  const box = $("#chefResult");
  box.classList.add("ai-output");
  if (!ingredients.length) {
    box.textContent = "Añade ingredientes a tu despensa para que Chef IA pueda crear una receta.";
    return;
  }
  const button = $("#chefSuggest");
  button.disabled = true;
  button.textContent = "✨ Pensando una receta…";
  box.textContent = "Estoy buscando una combinación que aproveche tus alimentos.";
  try {
    const response = await fetch(QCH_AI_API + "/api/chef", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ingredients,
        servings: Number($("#familyServings")?.value) || 2
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudo generar la receta.");
    box.textContent = data.answer || "No se recibió una propuesta. Inténtalo otra vez.";
  } catch (error) {
    box.textContent = error.message || "No se pudo conectar con Chef IA. Comprueba tu conexión e inténtalo de nuevo.";
  } finally {
    button.disabled = false;
    button.textContent = "Crear una idea con mi despensa";
  }
});
