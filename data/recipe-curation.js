// Revisión editorial del catálogo: se retiran preparaciones demasiado elementales,
// salsas/acompañamientos aislados y combinaciones que no funcionan como receta completa.
export const excludedRecipeIds = new Set([
 "pasta-tomate","huevos-revueltos","ensalada-aguacate","manzana-yogur",
 "tostadas-aguacate","tortitas-manzana","porridge-manzana","sandwich-pollo",
 "arroz-atun","bruschetta","tzatziki","hummus","naan","pico-gallo",
 "patacones","pao-queijo","mangú","patatas-pobres","pancakes","crepes"
]);
export const curatedIngredients = [
 ["Guascas","🌿"],["Comino","🧂"],["Levadura seca","🧫"],["Agua","💧"],["Albahaca","🌿"],
 ["Jengibre","🫚"],["Garam masala","🧂"],["Cúrcuma","🟡"],["Fideos de arroz","🍜"],
 ["Salsa de pescado","🐟"],["Tamarindo","🟤"],["Brotes de soja","🌱"],["Anís estrellado","⭐"],
 ["Canela en rama","🟤"],["Cilantro","🌿"],["Gambas","🦐"],["Mejillones","🦪"],["Calamar","🦑"],
 ["Azafrán","🌼"],["Fideos ramen","🍜"],["Cebolleta","🧅"],["Tomillo","🌿"],["Pan rallado","🍞"]
].map(([name,emoji])=>({name,emoji}));
export const curatedRecipes = [
 {
  id:"ajiaco-colombiano",name:"Ajiaco santafereño colombiano",country:"Colombia",category:"Colombianas",meal:"Almuerzo",time:95,difficulty:"Media",budget:false,servings:4,emoji:"🥣",
  description:"Sopa bogotana de pollo con tres tipos de patata, mazorca y guascas; se sirve con crema y aguacate.",
  ingredients:["Pollo","Patata","Maíz","Cebolla","Ajo","Caldo","Crema","Aguacate","Guascas","Aceite de oliva","Sal","Pimienta"],
  amounts:{"Pollo":"700 g de pechuga o muslos","Patata":"900 g (mezcla de variedades si es posible)","Maíz":"2 mazorcas en trozos","Cebolla":"1 mediana","Ajo":"2 dientes","Caldo":"1,8 litros de caldo de pollo","Crema":"150 ml","Aguacate":"2 unidades","Guascas":"2 cucharadas secas","Aceite de oliva":"1 cucharada","Sal":"al gusto","Pimienta":"al gusto"},
  steps:[
   "Pon el pollo en una olla grande con el caldo, la cebolla partida en dos y los dientes de ajo. Lleva a hervor suave, retira la espuma y cocina parcialmente tapado durante 25 minutos.",
   "Saca el pollo, comprueba que el centro alcance 74 °C y resérvalo tapado. Retira cebolla y ajo del caldo. Añade las mazorcas y las patatas más firmes cortadas en trozos medianos.",
   "Cocina 15 minutos a hervor suave. Incorpora las patatas más harinosas en trozos pequeños; algunas se desharán y darán cuerpo natural a la sopa.",
   "Añade las guascas y cocina otros 20–25 minutos, removiendo con cuidado. La preparación debe quedar espesa, con trozos de patata todavía reconocibles y el maíz tierno.",
   "Desmenuza el pollo en hebras gruesas y devuélvelo a la olla durante los últimos 5 minutos. Ajusta sal y pimienta; añade un poco de caldo caliente si queda excesivamente espeso.",
   "Sirve muy caliente con crema y aguacate en recipientes separados. La textura tradicional es abundante, no una crema triturada."
  ]
 },
 {
  id:"empanadas-colombianas",name:"Empanadas colombianas de carne y papa",country:"Colombia",category:"Colombianas",meal:"Almuerzo · Cena",time:85,difficulty:"Media",budget:true,servings:4,emoji:"🥟",
  description:"Empanadas de maíz amarillo con relleno de carne, papa y hogao, fritas hasta quedar crujientes.",
  ingredients:["Harina de maíz","Carne molida","Patata","Cebolla","Tomate","Ajo","Comino","Aceite de oliva","Sal","Pimienta"],
  amounts:{"Harina de maíz":"300 g de harina precocida de maíz amarillo","Carne molida":"300 g","Patata":"250 g","Cebolla":"1 mediana","Tomate":"2 medianos","Ajo":"2 dientes","Comino":"1 cucharadita","Aceite de oliva":"2 cucharadas para el hogao, más aceite para freír","Sal":"al gusto","Pimienta":"al gusto"},
  steps:[
   "Pela las patatas, córtalas en cubos pequeños y cuécelas en agua con sal 10–12 minutos, hasta que estén tiernas pero no deshechas. Escurre y aplasta solo una parte.",
   "Prepara el hogao: sofríe la cebolla picada en aceite 4 minutos; añade ajo, tomate rallado, comino, sal y pimienta. Cocina 8 minutos hasta obtener una salsa concentrada.",
   "Agrega la carne molida al hogao y cocina deshaciendo los grumos hasta que esté completamente hecha. Incorpora la patata, mezcla y deja enfriar el relleno para que no humedezca la masa.",
   "Mezcla la harina precocida con 350–380 ml de agua tibia y sal. Amasa 2–3 minutos y deja reposar 5 minutos; debe quedar flexible, húmeda y sin grietas. Ajusta con pequeñas cantidades de agua.",
   "Divide la masa en 10–12 porciones. Coloca cada una entre dos plásticos y aplana hasta formar discos de unos 2 mm. Pon una cucharada de relleno en el centro, dobla y sella presionando con los dedos o un molde.",
   "Calienta aceite abundante a 170–175 °C. Fríe pocas empanadas a la vez durante 4–5 minutos, girándolas hasta que estén doradas y crujientes. Escurre sobre rejilla o papel y sirve calientes."
  ]
 },
 {
  id:"pho-bo",name:"Phở bò vietnamita de ternera",country:"Vietnam",category:"Asiáticas",meal:"Almuerzo",time:150,difficulty:"Alta",budget:false,servings:4,emoji:"🍜",
  description:"Caldo aromático de ternera con fideos de arroz, jengibre tostado, especias y hierbas frescas.",
  ingredients:["Carne de res","Fideos de arroz","Cebolla","Jengibre","Anís estrellado","Canela en rama","Caldo","Salsa de pescado","Cilantro","Limón","Brotes de soja","Sal"],
  amounts:{"Carne de res":"700 g de morcillo o falda, más 200 g de filete tierno para servir","Fideos de arroz":"300 g","Cebolla":"2 unidades","Jengibre":"80 g","Anís estrellado":"3 estrellas","Canela en rama":"1 rama de 5 cm","Caldo":"2,5 litros de caldo de ternera sin exceso de sal","Salsa de pescado":"3 cucharadas","Cilantro":"1 manojo pequeño","Limón":"2 unidades","Brotes de soja":"200 g","Sal":"al gusto"},
  steps:[
   "Parte una cebolla por la mitad y corta el jengibre a lo largo. Tuéstalos en una sartén seca o bajo el grill hasta que tengan zonas oscuras; esto aporta profundidad al caldo.",
   "Tuesta el anís estrellado y la canela 1 minuto en una olla seca. Añade el caldo, la carne de cocción larga, la cebolla y el jengibre tostados. Lleva a hervor suave y retira la espuma.",
   "Cocina parcialmente tapado entre 1 hora 45 minutos y 2 horas, hasta que la carne esté tierna. Cuela el caldo, retira la grasa superficial y sazona con salsa de pescado y sal.",
   "Retira la carne cocida, córtala en láminas y mantenla caliente. Corta el filete tierno en lonchas muy finas y reserva refrigerado hasta montar los cuencos.",
   "Hidrata o cuece los fideos de arroz según el envase y repártelos en cuatro cuencos calientes. Coloca encima las carnes y la cebolla restante cortada muy fina.",
   "Vierte el caldo en ebullición sobre la ternera cruda laminada para cocinarla en el propio cuenco. Añade cilantro, brotes de soja y zumo de limón; sirve inmediatamente."
  ]
 },
 {
  id:"ramen-pollo-huevo",name:"Ramen japonés de pollo, huevo y setas",country:"Japón",category:"Asiáticas",meal:"Cena",time:65,difficulty:"Media",budget:false,servings:4,emoji:"🍜",
  description:"Cuenco de fideos en caldo de pollo sazonado con soja, jengibre y ajo, terminado con huevo marinado y setas.",
  ingredients:["Pollo","Fideos ramen","Huevos","Caldo","Salsa de soja","Cebolla","Ajo","Jengibre","Champiñones","Espinaca","Cebolleta"],
  amounts:{"Pollo":"500 g de muslos deshuesados","Fideos ramen":"320 g","Huevos":"4 unidades","Caldo":"1,6 litros de caldo de pollo","Salsa de soja":"80 ml","Cebolla":"1 pequeña","Ajo":"3 dientes","Jengibre":"35 g","Champiñones":"200 g","Espinaca":"120 g","Cebolleta":"2 tallos"},
  steps:[
   "Cuece los huevos 6½–7 minutos desde que el agua hierva. Pásalos a agua con hielo, pélalos y déjalos 20 minutos en una mezcla de 3 cucharadas de soja y 3 cucharadas de agua.",
   "Dora los muslos de pollo en una olla con una cucharadita de aceite, primero por el lado de la piel si la tienen. Retira cuando estén dorados por fuera; terminarán de cocinarse en el caldo.",
   "En la misma olla sofríe cebolla, ajo y jengibre picados durante 2 minutos. Vierte el caldo y la salsa de soja restante; incorpora el pollo y cocina a hervor suave 18–22 minutos, hasta alcanzar 74 °C en el centro.",
   "Retira el pollo y córtalo en tiras. Cuela el caldo si deseas una textura más limpia y mantenlo caliente. Saltea los champiñones en una sartén hasta que se doren y añade la espinaca al final para que se marchite.",
   "Cuece los fideos ramen en una olla aparte siguiendo el tiempo del paquete. Escúrrelos bien; no los hiervas directamente en el caldo porque lo enturbiarían y absorberían demasiado líquido.",
   "Reparte los fideos en cuencos. Añade pollo, setas y espinaca; vierte el caldo muy caliente y termina con medio huevo marinado y cebolleta en rodajas."
  ]
 },
 {
  id:"sopa-cebolla-francesa",name:"Sopa de cebolla francesa gratinada",country:"Francia",category:"Sopas",meal:"Cena",time:75,difficulty:"Media",budget:true,servings:4,emoji:"🧅",
  description:"Cebolla caramelizada lentamente en caldo, cubierta con pan tostado y queso gratinado.",
  ingredients:["Cebolla","Mantequilla","Caldo","Pan","Queso","Tomillo","Sal","Pimienta"],
  amounts:{"Cebolla":"1 kg (5–6 grandes)","Mantequilla":"50 g","Caldo":"1,2 litros de caldo de carne o verduras","Pan":"4 rebanadas gruesas de pan rústico","Queso":"160 g de Gruyère o Emmental rallado","Tomillo":"3 ramitas o 1 cucharadita seco","Sal":"al gusto","Pimienta":"al gusto"},
  steps:[
   "Corta las cebollas en plumas finas y uniformes. Derrite la mantequilla en una olla de fondo grueso a fuego medio-bajo; incorpora la cebolla y una pizca de sal.",
   "Cocina 35–45 minutos, removiendo cada pocos minutos. La cebolla debe reducir mucho su volumen y adquirir un color marrón dorado profundo, sin quemarse ni quedar amarga.",
   "Añade el tomillo y un poco de pimienta. Vierte el caldo poco a poco, raspando el fondo para incorporar los jugos caramelizados. Lleva a hervor suave y cocina 20 minutos.",
   "Prueba y ajusta sal. Mientras tanto, tuesta las rebanadas de pan por ambos lados hasta que estén secas y firmes; así soportarán mejor el caldo.",
   "Reparte la sopa en recipientes resistentes al horno. Coloca una tostada sobre cada uno y cubre generosamente con queso rallado.",
   "Gratina bajo el grill precalentado hasta que el queso se funda y forme burbujas doradas. Sirve con cuidado porque los recipientes y el caldo estarán muy calientes."
  ]
 },
 {
  id:"paella-mariscos",name:"Paella de mariscos al estilo mediterráneo",country:"España",category:"Pescados",meal:"Almuerzo",time:60,difficulty:"Media",budget:false,servings:4,emoji:"🥘",
  description:"Arroz seco cocinado en paellera con gambas, mejillones, calamar, azafrán y un sofrito concentrado.",
  ingredients:["Arroz","Gambas","Mejillones","Calamar","Tomate","Pimiento","Ajo","Caldo","Azafrán","Limón","Aceite de oliva","Sal"],
  amounts:{"Arroz":"320 g de arroz redondo","Gambas":"250 g","Mejillones":"300 g limpios","Calamar":"200 g en anillas","Tomate":"2 maduros rallados","Pimiento":"1 rojo pequeño","Ajo":"3 dientes","Caldo":"900 ml de caldo de pescado caliente","Azafrán":"unas hebras","Limón":"1 unidad","Aceite de oliva":"3 cucharadas","Sal":"al gusto"},
  steps:[
   "Limpia los mejillones y desecha los que estén rotos o no se cierren al golpearlos suavemente. Pela las gambas si lo prefieres y corta el calamar en anillas; seca el marisco.",
   "Calienta el caldo y deja infusionar el azafrán 5 minutos. Mantén el caldo caliente durante toda la cocción para no interrumpir el hervor del arroz.",
   "En una paellera de 34–36 cm, dora las gambas 1 minuto por lado y retíralas. Saltea el calamar 2–3 minutos; añade el pimiento y cocina hasta que se ablande.",
   "Incorpora el ajo picado y el tomate rallado. Cocina el sofrito 6–8 minutos hasta que pierda el agua y quede concentrado. Distribuye el arroz y remueve 1 minuto para nacararlo.",
   "Vierte el caldo caliente, reparte el arroz en una capa uniforme y ajusta sal. Cocina 8 minutos a fuego medio-alto y luego 8–10 minutos a fuego medio-bajo; evita remover para formar una capa de arroz suelta.",
   "Coloca mejillones y gambas sobre el arroz durante los últimos 7 minutos. Cuando el líquido se haya absorbido y el grano esté tierno pero firme, retira del fuego y reposa 5 minutos cubierta con un paño limpio.",
   "Sirve con gajos de limón. El arroz debe quedar seco y separado, no caldoso; si el caldo se consume demasiado pronto, baja el fuego para evitar que se queme antes de terminar."
  ]
 }
 ,
 {
  id:"kotlet-schabowy",name:"Kotlet schabowy polaco con patatas",country:"Polonia",category:"Polacas",meal:"Almuerzo",time:50,difficulty:"Media",budget:false,servings:4,emoji:"🍽️",
  description:"Filetes de lomo de cerdo empanados y fritos hasta quedar dorados, servidos con patatas y ensalada de col.",
  ingredients:["Cerdo","Huevos","Harina","Pan rallado","Patata","Repollo","Limón","Mantequilla","Sal","Pimienta"],
  amounts:{"Cerdo":"4 filetes de lomo de 150 g","Huevos":"2 unidades","Harina":"70 g","Pan rallado":"120 g","Patata":"800 g","Repollo":"300 g finamente cortado","Limón":"1 unidad","Mantequilla":"30 g","Sal":"al gusto","Pimienta":"al gusto"},
  steps:[
   "Aplana los filetes entre dos hojas de papel hasta obtener un grosor uniforme de 5–7 mm. Sazona ambos lados con sal y pimienta; sécalos con papel para que el empanado se adhiera.",
   "Prepara tres platos: harina, huevos batidos y pan rallado. Pasa cada filete por harina sacudiendo el exceso, luego por huevo y finalmente por pan rallado, presionando ligeramente para formar una capa uniforme.",
   "Pela las patatas, córtalas en trozos regulares y cuécelas en agua con sal 15–18 minutos, hasta que estén tiernas. Escurre, añade mantequilla y aplasta ligeramente con un tenedor.",
   "Calienta una capa de aceite de 5–7 mm en una sartén amplia a fuego medio. Fríe los filetes de uno en uno o de dos en dos, 2–3 minutos por lado, hasta que el rebozado quede dorado y crujiente.",
   "Comprueba que el centro del cerdo alcance 63 °C y deja reposar al menos 3 minutos. Si los filetes son gruesos, termina la cocción a fuego bajo para que el empanado no se queme.",
   "Aliña el repollo cortado fino con zumo de limón, sal y pimienta y masajea brevemente para ablandarlo. Sirve el kotlet con las patatas y la ensalada de col."
  ]
 }
];