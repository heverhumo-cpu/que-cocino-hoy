const LANGS = ["es","pl","pt","en"];
const COUNTRY_NAMES = {
  PL:"Polonia",CO:"Colombia",MX:"México",AR:"Argentina",CL:"Chile",PE:"Perú",EC:"Ecuador",BO:"Bolivia",PY:"Paraguay",UY:"Uruguay",BR:"Brasil",VE:"Venezuela",CR:"Costa Rica",PA:"Panamá",DO:"República Dominicana",GT:"Guatemala",HN:"Honduras",SV:"El Salvador",NI:"Nicaragua",CU:"Cuba",US:"Estados Unidos",CA:"Canadá",ES:"España",PT:"Portugal",GB:"Reino Unido",DE:"Alemania",FR:"Francia",IT:"Italia"
};
const EMERGENCY = {PL:"112",CO:"123",MX:"911",AR:"107",CL:"131",PE:"106",EC:"911",BO:"118",PY:"141",UY:"105",BR:"192",VE:"911",CR:"911",PA:"911",DO:"911",GT:"122",HN:"911",SV:"132",NI:"118",CU:"104",US:"911",CA:"911",ES:"112",PT:"112",GB:"999 / 112",DE:"112",FR:"112",IT:"112"};
const TZ_COUNTRY = [
  [/^Europe\/Warsaw$/,"PL"],[/^Europe\/(Madrid|Canary|Ceuta)$/,"ES"],[/^Europe\/Lisbon|^Atlantic\/(Azores|Madeira)$/,"PT"],[/^Europe\/London$/,"GB"],[/^Europe\/Berlin$/,"DE"],[/^Europe\/Paris$/,"FR"],[/^Europe\/Rome$/,"IT"],
  [/^America\/Bogota$/,"CO"],[/^America\/Mexico_City|^America\/Cancun|^America\/Monterrey|^America\/Tijuana$/,"MX"],[/^America\/Argentina\//,"AR"],[/^America\/Santiago$/,"CL"],[/^America\/Lima$/,"PE"],[/^America\/Guayaquil$/,"EC"],[/^America\/La_Paz$/,"BO"],[/^America\/Asuncion$/,"PY"],[/^America\/Montevideo$/,"UY"],[/^America\/Sao_Paulo|^America\/Manaus|^America\/Belem|^America\/Fortaleza$/,"BR"],[/^America\/Caracas$/,"VE"],[/^America\/Costa_Rica$/,"CR"],[/^America\/Panama$/,"PA"],[/^America\/Santo_Domingo$/,"DO"],[/^America\/Guatemala$/,"GT"],[/^America\/Tegucigalpa$/,"HN"],[/^America\/El_Salvador$/,"SV"],[/^America\/Managua$/,"NI"],[/^America\/Havana$/,"CU"],
  [/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Honolulu)$/,"US"],[/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax)$/,"CA"]
];
const TEXT = {
  es:{home:"Inicio",pantry:"Despensa",recipes:"Recetas",plan:"Mi plan",shopping:"Compras",more:"Más",settings:"País e idioma",country:"País",language:"Idioma",auto:"Detectado automáticamente",change:"Guardar preferencias",emergency:"Número local de emergencias",countryHint:"El país se estima usando la zona horaria y la región del dispositivo. Puedes corregirlo aquí.",saved:"Preferencias guardadas."},
  pl:{home:"Start",pantry:"Spiżarnia",recipes:"Przepisy",plan:"Mój plan",shopping:"Zakupy",more:"Więcej",settings:"Kraj i język",country:"Kraj",language:"Język",auto:"Wykryto automatycznie",change:"Zapisz ustawienia",emergency:"Lokalny numer alarmowy",countryHint:"Kraj jest szacowany na podstawie strefy czasowej i ustawień urządzenia. Możesz go zmienić.",saved:"Zapisano ustawienia."},
  pt:{home:"Início",pantry:"Despensa",recipes:"Receitas",plan:"Meu plano",shopping:"Compras",more:"Mais",settings:"País e idioma",country:"País",language:"Idioma",auto:"Detetado automaticamente",change:"Guardar preferências",emergency:"Número local de emergência",countryHint:"O país é estimado pelo fuso horário e pela região do dispositivo. Pode alterá-lo aqui.",saved:"Preferências guardadas."},
  en:{home:"Home",pantry:"Pantry",recipes:"Recipes",plan:"My plan",shopping:"Shopping",more:"More",settings:"Country and language",country:"Country",language:"Language",auto:"Detected automatically",change:"Save preferences",emergency:"Local emergency number",countryHint:"Country is estimated from your time zone and device region. You can change it here.",saved:"Preferences saved."}
};
const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const browserLocales = navigator.languages?.length ? navigator.languages : [navigator.language || "es"];
const regionFromLocale = () => {
  for (const tag of browserLocales) {
    try { const region = new Intl.Locale(tag).region; if (region && COUNTRY_NAMES[region]) return region; } catch {}
  }
  return null;
};
const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
const regionFromTimezone = () => TZ_COUNTRY.find(([pattern])=>pattern.test(timezone))?.[1] || null;
const languageFromDevice = () => {
  for (const tag of browserLocales) {
    const code = String(tag).toLowerCase().split("-")[0];
    if (LANGS.includes(code)) return code;
  }
  return "es";
};
const stored = read("qch-locale-settings") || {};
const detectedCountry = regionFromTimezone() || regionFromLocale() || "ES";
const settings = {
  country: stored.country && COUNTRY_NAMES[stored.country] ? stored.country : detectedCountry,
  language: stored.language && LANGS.includes(stored.language) ? stored.language : languageFromDevice(),
  countrySource: stored.country ? "manual" : regionFromTimezone() ? "timezone" : regionFromLocale() ? "device-region" : "fallback"
};
window.QCH_LOCALE = settings;
const t = key => TEXT[settings.language][key] || TEXT.es[key] || key;
const countries = Object.entries(COUNTRY_NAMES).sort((a,b)=>a[1].localeCompare(b[1],settings.language));
function applyLanguage() {
  document.documentElement.lang = settings.language;
  const labels = document.querySelectorAll(".bottom-nav .nav-item");
  const keys = ["home","pantry","recipes","plan","shopping","more"];
  labels.forEach((button,index)=>{
    const icon=button.querySelector("span");
    button.textContent="";
    if(icon) button.append(icon);
    button.append(document.createTextNode(t(keys[index])));
  });
  const date=document.querySelector("#todayLabel");
  if(date) date.textContent=new Intl.DateTimeFormat(settings.language,{weekday:"short",day:"numeric",month:"short"}).format(new Date());
}
function renderSettings() {
  const host=document.querySelector("#page-mas");
  if(!host || document.querySelector("#localeSettings")) return;
  const section=document.createElement("section");
  section.id="localeSettings";
  section.className="section-block locale-settings";
  section.innerHTML=`<div class="section-heading"><div><span class="eyebrow">PERSONALIZACIÓN</span><h2>${t("settings")}</h2><p class="muted">${t("auto")}</p></div><span class="planner-emoji">🌐</span></div>
  <div class="locale-grid"><label><span>${t("country")}</span><select id="qchCountry">${countries.map(([code,name])=>`<option value="${code}" ${code===settings.country?"selected":""}>${name}</option>`).join("")}</select></label>
  <label><span>${t("language")}</span><select id="qchLanguage"><option value="es">Español</option><option value="pl">Polski</option><option value="pt">Português</option><option value="en">English</option></select></label></div>
  <div class="locale-emergency"><b>${t("emergency")}</b><strong id="qchEmergency">${EMERGENCY[settings.country]||"112 / número local"}</strong></div>
  <p class="locale-hint">${t("countryHint")}</p><button class="primary-button" id="qchSaveLocale">${t("change")}</button><p class="locale-status" id="qchLocaleStatus" aria-live="polite"></p>`;
  host.prepend(section);
  section.querySelector("#qchLanguage").value=settings.language;
  section.querySelector("#qchCountry").addEventListener("change",e=>section.querySelector("#qchEmergency").textContent=EMERGENCY[e.target.value]||"Verifica el número local");
  section.querySelector("#qchSaveLocale").addEventListener("click",()=>{
    settings.country=section.querySelector("#qchCountry").value;
    settings.language=section.querySelector("#qchLanguage").value;
    settings.countrySource="manual";
    localStorage.setItem("qch-locale-settings",JSON.stringify({country:settings.country,language:settings.language}));
    window.QCH_LOCALE=settings;
    section.querySelector("#qchLocaleStatus").textContent=t("saved");
    applyLanguage();
    section.querySelector(".section-heading h2").textContent=t("settings");
    section.querySelector(".section-heading p").textContent=t("auto");
    section.querySelector(".locale-hint").textContent=t("countryHint");
    section.querySelector(".locale-emergency b").textContent=t("emergency");
    section.querySelector("#qchSaveLocale").textContent=t("change");
    section.querySelector(".locale-grid label:first-child span").textContent=t("country");
    section.querySelector(".locale-grid label:last-child span").textContent=t("language");
    section.querySelector("#qchLocaleStatus").textContent=t("saved");
    document.documentElement.lang=settings.language;
  });
}
applyLanguage();
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",renderSettings,{once:true}); else renderSettings();
