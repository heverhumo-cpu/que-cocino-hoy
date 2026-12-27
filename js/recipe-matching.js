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
function scaleAdditionalQuantities(value,factor,leadingUnit){
  const pattern=/\d+(?:[.,]\d+)?(?:[½¼¾])?|[½¼¾]/g;
  return String(value).replace(pattern,(token,offset,source)=>{
    const before=source.slice(0,offset);
    const after=source.slice(offset+token.length);
    const countUnit=/^(?:unidades?|filetes?|rebanadas?|tortillas?|raciones?|hojas?|manojos?|ramitas?|ramas?|piezas?|porciones?)$/i.test(String(leadingUnit||""));
    if(countUnit&&before.lastIndexOf("(")>before.lastIndexOf(")"))return token;
    const hasUnit=/^\s*(?:(?:[–-])\s*\d+(?:[.,]\d+)?(?:[½¼¾])?\s*)?(?:tazas?|cucharadas?|cucharaditas?|gramos?|g|kg|ml|litros?|l|dientes?|rebanadas?|filetes?|unidades?|puñados?|lonchas?|tortillas?|raciones?|hojas?|manojos?|ramitas?|ramas?|piezas?|porciones?|grandes?|medianos?|medianas?|pequeños?|pequeñas?)\b/i.test(after);
    if(!hasUnit||/\bde\s*$/i.test(before))return token;
    const mixed=token.match(/^(\d+)([½¼¾])$/);
    const quantity=mixed?Number(mixed[1])+FRACTIONS[mixed[2]]:(FRACTIONS[token]??Number(token.replace(",",".")));
    const scaled=quantity*factor;
    const unitMatch=after.match(/^(\s*)(taza|tazas|cucharada|cucharadas|cucharadita|cucharaditas|gramo|gramos|diente|dientes|rebanada|rebanadas|filete|filetes|unidad|unidades|puñado|puñados|loncha|lonchas|tortilla|tortillas|ración|raciones|hoja|hojas|manojo|manojos|ramita|ramitas|rama|ramas|pieza|piezas|porción|porciones)\b/i);
    if(unitMatch){
      const forms={taza:scaled>1?"tazas":"taza",tazas:scaled>1?"tazas":"taza",cucharada:scaled>1?"cucharadas":"cucharada",cucharadas:scaled>1?"cucharadas":"cucharada",cucharadita:scaled>1?"cucharaditas":"cucharadita",cucharaditas:scaled>1?"cucharaditas":"cucharadita",gramo:scaled>1?"gramos":"gramo",gramos:scaled>1?"gramos":"gramo",diente:scaled>1?"dientes":"diente",dientes:scaled>1?"dientes":"diente",rebanada:scaled>1?"rebanadas":"rebanada",rebanadas:scaled>1?"rebanadas":"rebanada",filete:scaled>1?"filetes":"filete",filetes:scaled>1?"filetes":"filete",unidad:scaled>1?"unidades":"unidad",unidades:scaled>1?"unidades":"unidad",puñado:scaled>1?"puñados":"puñado",puñados:scaled>1?"puñados":"puñado",loncha:scaled>1?"lonchas":"loncha",lonchas:scaled>1?"lonchas":"loncha",tortilla:scaled>1?"tortillas":"tortilla",tortillas:scaled>1?"tortillas":"tortilla",ración:scaled>1?"raciones":"ración",raciones:scaled>1?"raciones":"ración",hoja:scaled>1?"hojas":"hoja",hojas:scaled>1?"hojas":"hoja",manojo:scaled>1?"manojos":"manojo",manojos:scaled>1?"manojos":"manojo",ramita:scaled>1?"ramitas":"ramita",ramitas:scaled>1?"ramitas":"ramita",rama:scaled>1?"ramas":"rama",ramas:scaled>1?"ramas":"rama",pieza:scaled>1?"piezas":"pieza",piezas:scaled>1?"piezas":"pieza",porción:scaled>1?"porciones":"porción",porciones:scaled>1?"porciones":"porción"};
      return formatQuantity(scaled)+unitMatch[1]+forms[unitMatch[2].toLowerCase()];
    }
    return formatQuantity(scaled);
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
  const unit=text.match(/^((?:\d+(?:[,.]\d+)?(?:[½¼¾])?)|[½¼¾])\s+(tazas?|cucharadas?|cucharaditas?|gramos?|g|kg|ml|litros?|dientes?|rebanadas?|filetes?|unidades?|puñados?|lonchas?|tortillas?|raciones?)(.*)$/i);
  if(unit){
    const token=unit[1],mixed=token.match(/^(\d+)([½¼¾])$/);
    const qty=mixed?Number(mixed[1])+FRACTIONS[mixed[2]]:(FRACTIONS[token]??Number(token.replace(",",".")));
    const plural=qty>1;
    const forms={
      taza:plural?"tazas":"taza",tazas:plural?"tazas":"taza",
      cucharada:plural?"cucharadas":"cucharada",cucharadas:plural?"cucharadas":"cucharada",
      cucharadita:plural?"cucharaditas":"cucharadita",cucharaditas:plural?"cucharaditas":"cucharadita",
      gramo:plural?"gramos":"gramo",gramos:plural?"gramos":"gramo",g:"g",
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
    const suffix=scaleAdditionalQuantities(unit[3]||"",factor,unit[2]);
    const ingredient=String(name).toLocaleLowerCase("es");
    if(suffix.toLocaleLowerCase("es").includes(ingredient))return token+" "+(forms[unit[2].toLowerCase()]||unit[2])+suffix;
    return /^\s+[a-záéíóúñ]/i.test(suffix)?token+" "+(forms[unit[2].toLowerCase()]||unit[2])+suffix+" de "+ingredient:token+" "+(forms[unit[2].toLowerCase()]||unit[2])+" de "+ingredient+suffix;
  }
  if(/^\d+(?:[,.]\d+)?$|^[½¼¾]$/.test(text))return text+" "+String(name).toLocaleLowerCase("es");
  const ingredient=String(name).trim().toLocaleLowerCase("es");
  const singular=ingredient.endsWith("s")?ingredient.slice(0,-1):ingredient;
  const lower=text.toLocaleLowerCase("es");
  if(lower.includes(ingredient)||lower.includes(singular))return text;
  const adjective=text.match(/^(\\d+(?:[,.]\\d+)?(?:[½¼¾])?|[½¼¾])\\s+(grande|grandes|mediana|mediano|medianas|medianos|pequeña|pequeño|pequeñas|pequeños)$/i);
  if(adjective)return adjective[1]+" "+ingredient+" "+adjective[2];
  return text+" de "+ingredient;
}");
  if(new RegExp("\\b(?:"+escaped+"|"+ingredient.replace(/[.*+?^${}()|[\]\\]/g,"\\  if(/\b(taza|tazas|cucharada|cucharadas|cucharadita|cucharaditas|gramos?|kg|ml|litros?|diente|dientes|rebanadas?|filetes?|unidades?|puñados|lonchas|tortillas|raciones)\b/i.test(text))return text+" de "+String(name).toLocaleLowerCase("es");
  return text+" de "+String(name).toLocaleLowerCase("es");
}")+")\\b","i").test(text))return text;
  if(/^\\d+(?:[,.]\\d+)?(?:[½¼¾])?\\s+(?:grande|grandes|mediano|mediana|medianos|medianas|pequeño|pequeña|pequeños|pequeñas)$/i.test(text)){
    const parts=text.match(/^(\\d+(?:[,.]\\d+)?(?:[½¼¾])?)\\s+(.+)$/i);
    return parts[1]+" "+ingredient+" "+parts[2];
  }
  return text+" de "+ingredient;
}
