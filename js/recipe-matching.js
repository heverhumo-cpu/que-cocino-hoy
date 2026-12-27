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

const FRACTIONS={"½":0.5,"¼":0.25,"¾":0.75};
function scaleAdditionalQuantities(value,factor){
  const pattern=/\\d+(?:[.,]\\d+)?(?:[½¼¾])?|[½¼¾]/g;
  return String(value).replace(pattern,(token,offset,source)=>{
    const before=source.slice(0,offset);
    const after=source.slice(offset+token.length);
    const hasUnit=/^\\s*(?:(?:[–-])\\s*\\d+(?:[.,]\\d+)?(?:[½¼¾])?\\s*)?(?:tazas?|cucharadas?|cucharaditas?|gramos?|g|kg|ml|litros?|l|dientes?|rebanadas?|filetes?|unidades?|puñados?|lonchas?|tortillas?|raciones?|hojas?|manojos?|ramitas?|ramas?|piezas?|porciones?|grandes?|medianos?|medianas?|pequeños?|pequeñas?)\\b/i.test(after);
    if(!hasUnit||/\\bde\\s*$/i.test(before))return token;
    const mixed=token.match(/^(\\d+)([½¼¾])$/);
    const quantity=mixed?Number(mixed[1])+FRACTIONS[mixed[2]]:(FRACTIONS[token]??Number(token.replace(",",".")));
    return formatQuantity(quantity*factor);
  });
}
function formatQuantity(value){
  const n=Number(value);
  if(!Number.isFinite(n))return String(value);
  const rounded=Math.round(n*100)/100;
  const whole=Math.floor(rounded),fraction=Math.round((rounded-whole)*4)/4;
  if(whole===0&&fraction===0.25)return "¼";
  if(whole===0&&fraction===0.5)return "½";
  if(whole===0&&fraction===0.75)return "¾";
  if(fraction===0.25)return whole+"¼";
  if(fraction===0.5)return whole+"½";
  if(fraction===0.75)return whole+"¾";
  return String(rounded).replace(".",",");
}
export function formatRecipeAmount(amount,name,servings=2,baseServings=2){
  let text=String(amount||"Al gusto").trim();
  const factor=Math.max(0.25,Math.min(10,Number(servings)||2))/(Number(baseServings)||2);
  const match=text.match(/^(\d+(?:[.,]\d+)?(?:[½¼¾])?|½|¼|¾)(?=\s|$)/);
  if(match){
    const mixed=match[1].match(/^(\d+)([½¼¾])$/);
    const raw=mixed?Number(mixed[1])+FRACTIONS[mixed[2]]:(FRACTIONS[match[1]]??Number(match[1].replace(",",".")));
    text=formatQuantity(raw*factor)+text.slice(match[0].length);
  }
  const adjective=text.match(/^((?:\d+(?:[,.]\d+)?(?:[½¼¾])?)|[½¼¾])\s+(grande|grandes|mediana|mediano|medianas|medianos|pequeña|pequeño|pequeñas|pequeños)(\s*\([^)]*\))?$/i);
  if(adjective){
    const noun=String(name).toLocaleLowerCase("es");
    const token=adjective[1];
    const mixed=token.match(/^(\d+)([½¼¾])$/);
    const qty=mixed?Number(mixed[1])+FRACTIONS[mixed[2]]:(FRACTIONS[token]??Number(token.replace(",",".")));
    const plural=qty>1;
    const nounForm=plural?(noun.endsWith("s")?noun:(/[aeiouáéó]$/.test(noun)?noun+"s":noun+"es")):noun;
    const forms={grande:plural?"grandes":"grande",grandes:plural?"grandes":"grande",mediana:plural?"medianas":"mediana",medianas:plural?"medianas":"mediana",mediano:plural?"medianos":"mediano",medianos:plural?"medianos":"mediano",pequeña:plural?"pequeñas":"pequeña",pequeñas:plural?"pequeñas":"pequeña",pequeño:plural?"pequeños":"pequeño",pequeños:plural?"pequeños":"pequeño"};
    return token+" "+nounForm+" "+(forms[adjective[2].toLowerCase()]||adjective[2])+(adjective[3]||"");
  }
  const unit=text.match(/^((?:\d+(?:[,.]\d+)?(?:[½¼¾])?)|[½¼¾])\s+(tazas?|cucharadas?|cucharaditas?|gramos?|kg|ml|litros?|dientes?|rebanadas?|filetes?|unidades?|puñados?|lonchas?|tortillas?|raciones?)(.*)$/i);
  if(unit){
    const token=unit[1],mixed=token.match(/^(\d+)([½¼¾])$/);
    const qty=mixed?Number(mixed[1])+FRACTIONS[mixed[2]]:(FRACTIONS[token]??Number(token.replace(",",".")));
    const plural=qty>1;
    const forms={
      taza:plural?"tazas":"taza",tazas:plural?"tazas":"taza",
      cucharada:plural?"cucharadas":"cucharada",cucharadas:plural?"cucharadas":"cucharada",
      cucharadita:plural?"cucharaditas":"cucharadita",cucharaditas:plural?"cucharaditas":"cucharadita",
      gramo:plural?"gramos":"gramo",gramos:plural?"gramos":"gramo",
      kg:"kg",ml:"ml",litro:plural?"litros":"litro",litros:plural?"litros":"litro",
      diente:plural?"dientes":"diente",dientes:plural?"dientes":"diente",
      rebanada:plural?"rebanadas":"rebanada",rebanadas:plural?"rebanadas":"rebanada",
      filete:plural?"filetes":"filete",filetes:plural?"filetes":"filete",
      unidad:plural?"unidades":"unidad",unidades:plural?"unidades":"unidad",
      puñado:plural?"puñados":"puñado",puñados:plural?"puñados":"puñado",
      loncha:plural?"lonchas":"loncha",lonchas:plural?"lonchas":"loncha",
      tortilla:plural?"tortillas":"tortilla",tortillas:plural?"tortillas":"tortilla",
      ración:plural?"raciones":"ración",raciones:plural?"raciones":"ración"
    };
    const suffix=scaleAdditionalQuantities(unit[3]||"",factor);
    const ingredient=String(name).toLocaleLowerCase("es");
    if(suffix.toLocaleLowerCase("es").includes(ingredient))return token+" "+(forms[unit[2].toLowerCase()]||unit[2])+suffix;
    return /^\\s+[a-záéíóúñ]/i.test(suffix)?token+" "+(forms[unit[2].toLowerCase()]||unit[2])+suffix+" de "+ingredient:token+" "+(forms[unit[2].toLowerCase()]||unit[2])+" de "+ingredient+suffix;
  }
  if(/^\d+(?:[,.]\d+)?$|^[½¼¾]$/.test(text))return text+" "+String(name).toLocaleLowerCase("es");
  if(/\b(taza|tazas|cucharada|cucharadas|cucharadita|cucharaditas|gramos?|kg|ml|litros?|diente|dientes|rebanadas?|filetes?|unidades?|puñados|lonchas|tortillas|raciones)\b/i.test(text))return text+" de "+String(name).toLocaleLowerCase("es");
  return text+" de "+String(name).toLocaleLowerCase("es");
}
