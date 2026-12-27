const dishes = [
["paella-valenciana","Paella valenciana","España","Españolas","Almuerzo",65,"Arroz,Pollo,Conejo,Judías verdes,Garrofón,Tomate,Agua,Aceite de oliva,Pimentón dulce,Azafrán,Sal","rice"],
["gazpacho-andaluz","Gazpacho andaluz","España","Españolas","Almuerzo · Cena",15,"Tomate,Pepino,Pimiento,Ajo,Pan,Aceite de oliva,Vinagre de Jerez,Agua,Sal","cold"],
["croquetas-pollo","Croquetas caseras de pollo","España","Españolas","Cena",50,"Pollo,Leche,Harina,Mantequilla,Huevos,Pan rallado,Aceite de oliva,Sal,Nuez moscada","fry"],
["fabada-asturiana","Fabada asturiana","España","Españolas","Almuerzo",150,"Fabes,Chorizo,Morcilla,Lacón,Panceta,Cebolla,Ajo,Laurel,Azafrán,Agua,Sal","stew"],
["patatas-riojana","Patatas a la riojana","España","Españolas","Almuerzo",40,"Patata,Chorizo,Pimiento verde,Pimiento rojo seco,Cebolla,Ajo,Caldo,Aceite de oliva,Sal,Pimentón dulce,Laurel,Guindilla,Perejil","stew"],
["pollo-chilindron","Pollo al chilindrón","España","Españolas","Almuerzo",45,"Pollo,Pimiento rojo,Pimiento verde,Tomate,Cebolla,Ajo,Jamón serrano,Vino blanco,Aceite de oliva,Sal","stew"],
["merluza-verde","Merluza en salsa verde","España","Pescados","Cena",25,"Merluza,Ajo,Perejil,Caldo de pescado,Harina,Aceite de oliva,Sal","stew"],
["salmorejo","Salmorejo cordobés","España","Españolas","Almuerzo",15,"Tomate,Pan,Ajo,Huevos,Aceite de oliva,Vinagre de Jerez,Jamón serrano,Sal","cold"],
["empanada-gallega","Empanada gallega de pollo","España","Españolas","Cena",105,"Harina,Agua,Levadura seca,Pollo,Tomate,Cebolla,Pimiento,Huevos,Aceite de oliva,Sal","bake"],
["arroz-leche","Arroz con leche","España","Postres","Postre",45,"Arroz,Leche,Agua,Canela en rama,Corteza de limón,Azúcar,Mantequilla,Sal","dessert"],
["lasana-carne","Lasaña casera de carne","Italia","Italianas","Almuerzo · Cena",75,"Pasta,Carne molida,Tomate,Cebolla,Ajo,Aceite de oliva,Queso,Leche,Harina,Sal,Pimienta negra,Mantequilla","bake"],
["risotto-champinones","Risotto de champiñones","Italia","Italianas","Almuerzo",35,"Arroz,Champiñones,Cebolla,Ajo,Queso,Caldo,Aceite de oliva,Sal,Pimienta negra,Mantequilla","rice"],
["carbonara","Pasta a la carbonara","Italia","Italianas","Cena",25,"Pasta,Guanciale,Pecorino romano,Yemas de huevo,Sal,Pimienta negra","pasta"],
["pizza-margarita","Pizza margarita casera","Italia","Italianas","Cena",120,"Harina,Agua,Levadura seca,Tomate triturado,Queso mozzarella,Albahaca fresca,Aceite de oliva,Sal","bake"],
["gnocchi-patata","Ñoquis de patata con salsa de tomate","Italia","Italianas","Almuerzo",50,"Patata,Harina,Huevos,Tomate,Ajo,Aceite de oliva,Queso,Sal","pasta"],
["minestrone","Sopa minestrone","Italia","Sopas","Cena",40,"Alubias,Tomate,Zanahoria,Calabacín,Cebolla,Ajo,Pasta,Caldo,Queso,Aceite de oliva,Sal,Pimienta negra","soup"],
["pollo-parmesana","Pollo a la parmesana","Italia","Italianas","Almuerzo",45,"Pechuga de pollo,Harina,Huevo,Pan rallado,Tomate triturado,Queso,Aceite de oliva,Sal","bake"],
["bruschetta","Bruschetta de tomate","Italia","Italianas","Desayuno · Cena",12,"Pan,Tomate,Ajo,Aceite de oliva,Sal","cold"],
["moussaka","Musaka griega","Grecia","Griegas","Almuerzo",120,"Carne de cordero molida,Berenjena,Patata,Tomate,Cebolla,Ajo,Aceite de oliva,Vino tinto,Orégano,Canela en polvo,Laurel,Azúcar,Mantequilla,Harina,Leche,Queso parmesano,Huevos,Nuez moscada,Sal,Pimienta negra","bake"],
["souvlaki-pollo","Souvlaki de pollo","Grecia","Griegas","Almuerzo",30,"Pollo,Aceite de oliva,Ajo,Orégano,Miel,Limón,Sal,Pimienta negra","grill"],
["tzatziki","Tzatziki griego","Grecia","Griegas","Acompañamiento",10,"Yogur,Pepino,Ajo,Limón,Aceite de oliva,Sal,Pimienta negra","cold"],
["pierogi-carne","Pierogi polacos de carne","Polonia","Polacas","Almuerzo · Cena",75,"Harina,Carne molida,Cebolla,Huevos,Aceite de oliva,Sal","dumpling"],
["bigos","Bigos polaco","Polonia","Polacas","Almuerzo",210,"Repollo,Chucrut,Cerdo,Salchicha ahumada polaca,Cebolla,Tomate,Setas secas,Ciruelas pasas,Laurel,Aceite de oliva,Sal,Pimienta negra","stew"],
["zurek","Żurek polaco casero","Polonia","Polacas","Almuerzo",70,"Caldo,Salchicha blanca polaca,Huevos,Ajo,Cebolla,Zakwas de centeno,Mejorana,Sal,Pimienta negra","soup"],
["placki-ziemniaczane","Placki ziemniaczane (tortitas polacas de patata)","Polonia","Polacas","Cena",30,"Patata,Huevos,Harina,Cebolla,Yogur,Aceite de oliva,Sal","fry"],
["golabki","Gołąbki (rollitos polacos de repollo)","Polonia","Polacas","Almuerzo",80,"Repollo,Carne molida,Arroz,Cebolla,Ajo,Huevos,Perejil,Tomate,Aceite de oliva,Sal,Pimienta negra","stew"],
["goulash","Goulash húngaro","Hungría","Europeas","Almuerzo",100,"Carne de res,Patata,Zanahoria,Chirivía,Pimiento verde,Cebolla,Ajo,Tomate,Aceite vegetal,Sal,Pimienta negra,Pimentón dulce,Comino,Apio,Laurel","stew"],
["schnitzel","Schnitzel de pollo","Austria","Europeas","Almuerzo",30,"Pollo,Huevos,Harina,Pan rallado,Limón,Aceite vegetal,Mantequilla,Sal,Pimienta negra","fry"],
["ratatouille","Ratatouille provenzal","Francia","Europeas","Cena",55,"Berenjena,Calabacín,Tomate,Pimiento,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","bake"],
["quiche-verduras","Quiche casera de verduras","Francia","Europeas","Cena",55,"Harina,Huevos,Leche,Queso,Espinaca,Cebolla,Sal,Mantequilla","bake"],
["crepes","Crepes caseros","Francia","Desayunos","Desayuno",25,"Harina,Leche,Huevos,Mantequilla","pancake"],
["fish-pie","Pastel británico de pescado","Reino Unido","Europeas","Cena",55,"Pescado blanco,Patata,Leche,Mantequilla,Guisantes,Harina,Caldo de pescado,Perejil,Sal,Pimienta negra","bake"],
["manti","Manti turcos con yogur","Turquía","Árabes","Almuerzo",70,"Harina,Carne molida,Cebolla,Huevos,Yogur,Ajo,Sal,Pimienta negra","dumpling"],
["falafel","Falafel casero de garbanzos","Líbano","Árabes","Almuerzo · Cena",35,"Garbanzos,Cebolla,Ajo,Perejil,Aceite de oliva,Sal","fry"],
["hummus","Hummus tradicional","Líbano","Árabes","Acompañamiento",10,"Garbanzos,Limón,Ajo,Aceite de oliva,Sal","cold"],
["shakshuka-verde","Shakshuka verde de espinacas","Túnez","Árabes","Desayuno",25,"Huevos,Espinaca,Calabacín,Pimiento verde,Cebolleta,Guisantes,Ajo,Chile verde,Aceite de oliva,Sal,Pimienta negra,Comino,Nuez moscada,Lima,Crema fresca,Queso feta","stew"],
["couscous","Cuscús marroquí con verduras","Marruecos","Árabes","Almuerzo",40,"Cuscús,Cebolla,Zanahoria,Chirivía,Calabacín,Garbanzo,Tomate,Concentrado de tomate,Naranja,Cilantro,Aceite vegetal,Cúrcuma,Jengibre,Canela en polvo,Caldo,Pimienta negra,Sal","steam"],
["tajine-pollo","Tajín marroquí de pollo y limón","Marruecos","Árabes","Almuerzo",65,"Pollo,Cebolla,Ajo,Jengibre,Miel,Azafrán,Aceitunas,Limón encurtido,Caldo,Aceite de oliva,Sal,Pimienta negra","stew"],
["biryani","Biryani de pollo","India","Asiáticas","Almuerzo",90,"Arroz basmati,Pollo,Yogur,Cebolla,Ajo,Jengibre,Garam masala,Cúrcuma,Chile en polvo,Comino,Canela en rama,Cardamomo,Clavo,Cilantro,Menta,Ghee,Sal","rice"],
["butter-chicken","Pollo mantequilla indio","India","Asiáticas","Almuerzo",45,"Pollo,Yogur,Tomate concentrado,Cebolla,Ajo,Jengibre,Mantequilla,Nata,Garam masala,Comino,Chile en polvo,Aceite vegetal,Sal,Pimienta negra","stew"],
["dal-tadka","Dal tadka de lentejas","India","Asiáticas","Almuerzo · Cena",35,"Lentejas,Agua,Tomate,Cebolla,Ajo,Jengibre,Comino,Cúrcuma,Semillas de mostaza,Chile seco,Aceite de oliva,Cilantro,Sal","stew"],
["naan","Pan naan casero","India","Asiáticas","Acompañamiento",100,"Harina,Yogur,Leche,Levadura seca,Aceite de oliva,Sal","bake"],
["pad-thai","Pad thai casero de pollo","Tailandia","Asiáticas","Almuerzo",30,"Fideos de arroz,Pollo,Huevos,Zanahoria,Cebolla,Ajo,Brotes de soja,Cebolleta,Salsa de pescado,Tamarindo,Azúcar,Cacahuetes,Lima,Aceite vegetal","stir"],
["fried-rice","Arroz frito chino con verduras","China","Asiáticas","Almuerzo",20,"Arroz,Huevos,Zanahoria,Guisantes,Cebolla,Aceite de oliva,Sal","stir"],
["dumplings","Dumplings chinos de cerdo","China","Asiáticas","Cena",55,"Harina,Cerdo,Repollo,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","dumpling"],
["teriyaki","Pollo teriyaki japonés","Japón","Asiáticas","Almuerzo",30,"Pollo,Arroz,Ajo,Limón,Salsa de soja,Aceite de oliva,Azúcar","stew"],
["miso-soup","Sopa japonesa de miso y tofu","Japón","Sopas","Cena",20,"Dashi,Miso,Tofu,Wakame,Cebolleta,Espinaca,Agua","soup"],
["bibimbap","Bibimbap coreano casero","Corea del Sur","Asiáticas","Almuerzo",40,"Arroz,Huevos,Zanahoria,Espinaca,Champiñones,Aceite de oliva","rice"],
["kimchi-pancake","Tortitas coreanas de verduras","Corea del Sur","Asiáticas","Cena",20,"Kimchi,Salmuera de kimchi,Cebolleta,Harina,Harina de arroz,Huevos,Aceite vegetal,Azúcar,Salsa de soja,Vinagre de arroz,Aceite de sésamo,Semillas de sésamo","pancake"],
["pho","Phở gà vietnamita de pollo","Vietnam","Asiáticas","Almuerzo",100,"Pollo,Fideos de arroz,Cebolla,Jengibre,Anís estrellado,Canela en rama,Caldo,Salsa de pescado,Cilantro,Lima,Brotes de soja,Sal","soup"],
["spring-rolls","Rollitos vietnamitas frescos","Vietnam","Asiáticas","Cena",25,"Pollo,Zanahoria,Pepino,Lechuga,Papel de arroz","cold"],
["tacos-pollo","Tacos mexicanos de pollo","México","Mexicanas","Almuerzo · Cena",25,"Pollo,Tomate,Cebolla,Limón,Maíz,Aceite de oliva,Sal,Pimienta negra","taco"],
["enchiladas","Enchiladas rojas de pollo","México","Mexicanas","Almuerzo",45,"Pollo,Tomate,Cebolla,Ajo,Chile guajillo,Queso,Tortillas de maíz,Aceite de oliva,Sal","bake"],
["chilaquiles","Chilaquiles rojos con huevo","México","Mexicanas","Desayuno",25,"Tortillas de maíz,Tomate,Chile guajillo,Ajo,Cebolla,Aceite vegetal,Epazote,Sal,Huevos,Crema ácida,Queso fresco,Frijoles negros","stew"],
["pozole","Pozole rojo de cerdo","México","Mexicanas","Almuerzo",150,"Cerdo,Maíz pozolero,Chile guajillo,Chile ancho,Ajo,Cebolla,Orégano,Laurel,Agua,Caldo,Repollo,Rábano,Limón,Sal","soup"],
["pico-gallo","Pico de gallo","México","Mexicanas","Acompañamiento",10,"Tomate,Cebolla,Limón,Perejil,Sal,Pimienta negra","cold"],
["bandeja-paisa","Bandeja paisa casera","Colombia","Colombianas","Almuerzo",100,"Frijoles,Arroz,Carne molida,Huevos,Plátano,Tomate,Cebolla,Ajo,Aguacate,Aceite de oliva,Sal","plate"],
["ajiaco","Ajiaco colombiano","Colombia","Colombianas","Almuerzo",90,"Pechuga de pollo,Papa sabanera,Papa criolla,Papa pastusa,Mazorca de maíz,Cebolla larga,Ajo,Guascas,Crema de leche,Alcaparras,Aguacate,Sal","soup"],
["sancocho","Sancocho de pollo","Colombia","Colombianas","Almuerzo",110,"Muslos de pollo,Yuca,Plátano verde,Mazorca de maíz,Patata,Cebolla larga,Ajo,Cilantro,Caldo,Sal","soup"],
["patacones","Patacones colombianos","Colombia","Colombianas","Acompañamiento",25,"Plátano,Ajo,Aceite de oliva,Sal","fry"],
["arepa-rellena","Arepa colombiana rellena de queso","Colombia","Colombianas","Desayuno",20,"Harina de maíz precocida,Agua,Queso blanco,Sal,Mantequilla","grill"],
["aji-gallina","Ají de gallina peruano","Perú","Peruanas","Almuerzo",45,"Pollo,Leche,Pan,Ajo,Cebolla,Ají amarillo,Aceite vegetal,Arroz,Patata,Sal","stew"],
["lomo-saltado","Lomo saltado peruano","Perú","Peruanas","Almuerzo",25,"Carne de res,Patata,Tomate,Cebolla,Ajo,Arroz,Salsa de soja,Vinagre,Cilantro,Aceite de oliva,Sal","stir"],
["ceviche","Ceviche peruano de pescado","Perú","Peruanas","Almuerzo",25,"Pescado blanco,Lima,Cebolla roja,Ají,Cilantro,Sal","cold"],
["arroz-chaufa","Arroz chaufa peruano","Perú","Peruanas","Almuerzo",25,"Arroz,Huevos,Pollo,Cebolla,Zanahoria,Cebolleta,Salsa de soja,Aceite de oliva","stir"],
["pabellon","Pabellón criollo venezolano","Venezuela","Latinoamericanas","Almuerzo",90,"Carne de res,Caraotas negras,Arroz,Plátano maduro,Cebolla,Pimiento rojo,Ajo,Tomate triturado,Aceite vegetal,Comino,Orégano,Salsa inglesa,Laurel,Caldo,Sal,Pimienta negra","plate"],
["hallacas","Hallacas venezolanas sencillas","Venezuela","Latinoamericanas","Almuerzo",120,"Harina de maíz,Pollo,Cerdo,Tomate,Cebolla,Ajo,Aceite de oliva,Sal","steam"],
["feijoada","Feijoada brasileña","Brasil","Latinoamericanas","Almuerzo",150,"Frijoles,Cerdo,Chorizo,Cebolla,Ajo,Aceite vegetal,Arroz,Sal","stew"],
["pao-queijo","Pão de queijo brasileño","Brasil","Latinoamericanas","Desayuno",35,"Almidón de tapioca,Queso,Huevos,Leche,Sal","bake"],
["asado-empanadas","Empanadas argentinas de carne","Argentina","Latinoamericanas","Almuerzo · Cena",55,"Harina,Carne molida,Cebolla,Huevos,Aceite de oliva,Sal,Pimienta negra","bake"],
["locro","Locro argentino de calabaza","Argentina","Latinoamericanas","Almuerzo",100,"Calabaza,Maíz,Frijoles,Cebolla,Patata,Aceite de oliva,Sal","stew"],
["milanesa","Milanesa casera de pollo","Argentina","Latinoamericanas","Almuerzo",30,"Pollo,Huevos,Pan,Harina,Limón,Aceite de oliva,Sal,Pimienta negra","fry"],
["gallo-pinto","Gallo pinto costarricense","Costa Rica","Latinoamericanas","Desayuno",20,"Arroz,Frijoles,Cebolla,Pimiento,Aceite de oliva,Sal","stir"],
["pupusas","Pupusas salvadoreñas de queso y frijol","El Salvador","Latinoamericanas","Cena",35,"Harina de maíz,Queso,Frijoles,Sal","grill"],
["mangú","Mangú dominicano con cebolla","República Dominicana","Latinoamericanas","Desayuno",30,"Plátano,Cebolla,Aceite de oliva,Vinagre,Sal,Mantequilla","mash"],
["jerk-chicken","Pollo jamaicano especiado","Jamaica","Latinoamericanas","Almuerzo",50,"Pollo,Ajo,Limón,Cebolla,Sal,Pimienta negra","bake"],
["pancakes","Pancakes esponjosos","Estados Unidos","Desayunos","Desayuno",20,"Harina,Leche,Huevos,Mantequilla,Polvo de hornear,Sal","pancake"],
["mac-cheese","Macarrones con queso","Estados Unidos","Italianas","Cena",25,"Pasta,Leche,Queso,Mantequilla,Harina,Sal,Pimienta negra","pasta"],
["chili","Chili con carne","Estados Unidos","Latinoamericanas","Almuerzo",50,"Carne molida,Frijoles,Tomate,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","stew"],
["banana-bread","Pan de banano casero","Estados Unidos","Postres","Merienda",60,"Plátano,Harina,Huevos,Leche,Mantequilla","bake"],
["salmon-horno","Salmón al horno con verduras","Noruega","Pescados","Cena",30,"Salmón,Patata,Zanahoria,Limón,Aceite de oliva,Sal,Pimienta negra","bake"],
["sopa-calabaza","Crema de calabaza","Global","Sopas","Cena",30,"Calabaza,Cebolla,Ajo,Leche,Aceite de oliva,Sal,Pimienta negra","soup"],
["ensalada-quinoa","Ensalada de quinoa y verduras","Global","Vegetarianas","Almuerzo · Cena",25,"Quinoa,Tomate,Pepino,Aguacate,Limón,Aceite de oliva,Sal,Pimienta negra","cold"],
["brownies","Brownies caseros de chocolate","Estados Unidos","Postres","Postre",40,"Harina,Huevos,Mantequilla,Chocolate,Azúcar","bake"],
["flan-huevo","Flan casero de huevo","España","Postres","Postre",55,"Huevos,Leche,Azúcar","dessert"],
["albondigas-tomate","Albóndigas caseras en salsa de tomate","España","Caseras","Almuerzo",45,"Carne molida,Huevos,Pan,Tomate,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","stew"],
["pollo-guisado-patatas","Pollo guisado con patatas","Casera","Caseras","Almuerzo",50,"Pollo,Patata,Zanahoria,Tomate,Cebolla,Ajo,Aceite de oliva,Sal","stew"],
["judias-patata-huevo","Judías verdes con patatas y huevo","España","Caseras","Almuerzo · Cena",30,"Judías verdes,Patata,Huevos,Ajo,Aceite de oliva,Sal","stew"],
["pasta-verduras","Macarrones con verduras salteadas","Casera","Caseras","Almuerzo · Cena",25,"Pasta,Calabacín,Pimiento,Tomate,Cebolla,Aceite de oliva,Sal,Pimienta negra","pasta"],
["crema-calabacin","Crema casera de calabacín","Casera","Caseras","Cena",30,"Calabacín,Patata,Cebolla,Leche,Aceite de oliva,Sal","soup"],
["arroz-cubana","Arroz a la cubana con huevo y tomate","España","Caseras","Almuerzo",25,"Arroz,Huevos,Tomate,Aceite de oliva,Sal","rice"],
["tortilla-calabacin","Tortilla casera de calabacín y cebolla","España","Caseras","Cena",25,"Huevos,Calabacín,Cebolla,Aceite de oliva,Sal","pancake"],
["patatas-pobres","Patatas a lo pobre con pimiento y cebolla","España","Caseras","Cena",35,"Patata,Cebolla,Pimiento,Ajo,Aceite de oliva,Sal","stew"],
["sopa-pollo-casera","Sopa casera de pollo y verduras","Casera","Sopas","Cena",45,"Pollo,Zanahoria,Patata,Cebolla,Ajo,Caldo,Sal","soup"],
["arroz-verduras-casero","Arroz casero con verduras","Casera","Caseras","Almuerzo",35,"Arroz,Zanahoria,Guisantes,Pimiento,Tomate,Cebolla,Aceite de oliva,Sal","rice"],
["lentejas-caseras-verduras","Lentejas caseras con verduras","Casera","Caseras","Almuerzo · Cena",40,"Lentejas,Zanahoria,Patata,Tomate,Cebolla,Ajo,Aceite de oliva,Sal","stew"],
["pollo-sudado-colombiano","Pollo sudado casero","Colombia","Colombianas","Almuerzo",50,"Pollo,Patata,Tomate,Cebolla,Ajo,Zanahoria,Aceite de oliva,Sal","stew"],
["carne-molida-papas","Carne molida guisada con papas","Casera","Caseras","Almuerzo",30,"Carne molida,Patata,Tomate,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","stew"],
["huevos-pericos","Huevos pericos colombianos","Colombia","Colombianas","Desayuno",12,"Huevos,Tomate,Cebolla larga,Aceite de oliva,Sal","stew"],
["kotlet-mielony","Kotlet mielony (filete ruso polaco)","Polonia","Polacas","Almuerzo",30,"Carne molida,Huevos,Pan,Cebolla,Aceite de oliva,Sal,Pimienta negra,Harina","fry"],
["sopa-tomate-arroz","Sopa casera de tomate con arroz","Casera","Sopas","Cena",30,"Tomate,Arroz,Caldo,Cebolla,Ajo,Aceite de oliva,Sal","soup"]
];
const categories=[...new Set(dishes.map(d=>d[3]))];
const emoji={"Carne de res":"🥩","Salmón":"🐟","Almidón de tapioca":"🌾","Chocolate":"🍫","Arroz":"🍚","Quinoa":"🌾","Pollo":"🍗","Tomate":"🍅","Cebolla":"🧅","Ajo":"🧄","Patata":"🥔","Zanahoria":"🥕","Pimiento":"🫑","Queso":"🧀","Leche":"🥛","Lentejas":"🫘","Frijoles":"🫘","Maíz":"🌽","Harina":"🌾","Pan":"🍞","Carne molida":"🥩","Cerdo":"🥓","Espinaca":"🥬","Champiñones":"🍄","Limón":"🍋","Aguacate":"🥑","Plátano":"🍌","Yogur":"🥣","Pepino":"🥒","Repollo":"🥬","Mantequilla":"🧈","Perejil":"🌿","Alubias":"🫘","Pescado blanco":"🐟","Calabacín":"🥒","Judías verdes":"🫛","Garbanzos":"🫘","Chorizo":"🌭","Caldo":"🍲","Harina de maíz":"🌽","Berenjena":"🍆","Guisantes":"🟢","Cuscús":"🌾","Tofu":"🧊","Miso":"🥣","Lechuga":"🥬","Yuca":"🍠","Calabaza":"🎃","Azúcar":"🍬","Aceite de oliva":"🫒"};
const allNames=[...new Set(dishes.flatMap(d=>d[6].split(",")))];
const amount=(name)=>({"Aceite de oliva":"2 cucharadas","Sal":"al gusto","Pimienta negra":"al gusto","Pimentón dulce":"½ cucharadita","Mantequilla":"25 g","Azúcar":"1 cucharada","Lentejas":"250 g","Zanahoria":"2 medianas","Carne de res":"500 g","Salmón":"4 filetes (500 g)","Almidón de tapioca":"250 g","Chocolate":"150 g","Arroz":"300 g","Quinoa":"250 g","Pollo":"600 g","Pechuga de pollo":"300 g","Tomate":"3 medianos","Tomate triturado":"150 g","Pan rallado":"60 g","Huevo":"2 unidades","Aceite de oliva":"2 cucharadas","Cebolla":"1 mediana","Ajo":"3 dientes","Patata":"600 g","Papa sabanera":"4 unidades (600 g)","Papa criolla":"2 unidades (200 g)","Papa pastusa":"2 unidades (300 g)","Pechuga de pollo":"2 unidades (600 g)","Muslos de pollo":"4 unidades (800 g)","Mazorca de maíz":"1 unidad","Cebolla larga":"1 tallo","Guascas":"1 ramita","Crema de leche":"100 ml","Alcaparras":"2 cucharadas","Aguacate":"1 unidad","Yuca":"350 g","Plátano verde":"1 unidad","Cilantro":"1 manojo pequeño","Queso":"150 g","Huevos":"4 unidades","Harina":"250 g","Harina de maíz":"300 g","Leche":"500 ml","Limón":"1 unidad","Pimiento":"1 mediano","Caldo":"1 litro","Pepino":"1 mediano","Pan":"4 rebanadas","Aceite de oliva":"2 cucharadas","Carne molida":"500 g","Cerdo":"500 g","Chorizo":"150 g","Espinaca":"150 g","Champiñones":"250 g","Yogur":"200 g","Repollo":"½ unidad","Berenjena":"1 grande","Guisantes":"150 g","Cuscús":"250 g","Tofu":"250 g","Miso":"2 cucharadas de pasta de miso","Lechuga":"1 pequeña","Yuca":"400 g","Calabaza":"500 g","Azúcar":"100 g","Canela":"1 cucharadita","Calabacín":"1 mediano","Judías verdes":"250 g","Alubias":"400 g cocidas","Garbanzos":"400 g cocidos","Garbanzo":"200 g cocido","Frijoles":"400 g cocidos","Aguacate":"1 unidad","Maíz":"250 g","Plátano":"2 unidades","Mantequilla":"50 g","Perejil":"1 manojo pequeño","Yogur natural":"200 g","Pasta":"300 g","Boniato":"2 medianos","Pescado blanco":"500 g","Tortillas":"8 unidades","Berenjena":"1 grande","Guisantes":"150 g","Azúcar":"100 g","Calabaza":"500 g","Sal":"al gusto"}[name]||"1 unidad");
const steps={
rice:["Antes de empezar, mide el arroz y el líquido que indica la receta. Lava y escurre el arroz solo si la variedad lo requiere. Pica la cebolla y el ajo finamente; corta las demás verduras y la proteína en piezas de tamaño parecido para que se cocinen de manera uniforme.","Calienta una olla amplia a fuego medio con una cucharada de aceite. Sofríe la cebolla durante 3–4 minutos, removiendo, hasta que esté transparente. Añade el ajo y cocina 30 segundos. Incorpora las verduras más firmes y después la proteína; dóralas por fuera sin amontonarlas. Si la receta lleva pimentón en polvo, aparta la olla del fuego antes de añadirlo y remueve unos segundos para que no se queme.","Agrega el arroz y remueve durante 1 minuto para que se impregne del sofrito. Vierte el líquido caliente medido y ajusta la sal. Cuando empiece a hervir, baja el fuego al mínimo y tapa. No remuevas durante la cocción para evitar que el arroz quede pastoso.","Cocina el tiempo indicado para el tipo de arroz, comprobando al final que esté tierno y que la proteína esté completamente cocida. Si se seca antes de tiempo, añade un poco de líquido caliente. Apaga, deja reposar tapado 5 minutos y separa los granos suavemente con un tenedor."],
stew:["Lava y seca las verduras. Pica la cebolla y el ajo; corta el resto de ingredientes en trozos regulares. Seca la carne o el pollo con papel de cocina y sazona ligeramente. Ten preparado el caldo o el agua antes de encender el fuego.","Calienta una cucharada de aceite en una olla a fuego medio. Si la receta lleva carne o pollo, dóralos en tandas para que tomen color en vez de hervirse y retíralos a un plato. Si es un guiso vegetal, omite este paso. En la misma olla sofríe la cebolla 4–5 minutos, añade el ajo durante 30 segundos y luego el tomate. Si utilizas pimentón en polvo, retira primero la olla del fuego, incorpóralo y remueve brevemente para evitar que se queme.","Si retiraste carne o pollo, devuélvelos a la olla. Incorpora las verduras y legumbres que indique la receta. Añade caldo o agua hasta cubrir parcialmente los ingredientes. Raspa el fondo con una cuchara para integrar los jugos dorados. Cuando rompa el hervor, baja el fuego y tapa dejando una pequeña salida de vapor.","Cocina a fuego suave, con burbujeo ligero, hasta que las verduras estén tiernas y la carne se pueda cortar fácilmente. El tiempo depende del corte y del tamaño de los trozos. Comprueba que pollo y otras aves alcancen 74 °C en el centro. Ajusta sal y espesor; deja reposar 5 minutos antes de servir."],
soup:["Lava, pela cuando corresponda y corta las verduras en trozos de tamaño similar para que se ablanden al mismo tiempo. Pica la cebolla y el ajo por separado. Si la receta incluye legumbres secas, deben estar previamente remojadas y cocidas según su variedad; no las añadas crudas sin ajustar el tiempo.","Pon una olla a fuego medio con una cucharada de aceite. Añade la cebolla y cocínala 3–4 minutos hasta que esté transparente. Incorpora el ajo y remueve 30 segundos. Añade las verduras más duras primero y sofríe 2 minutos para potenciar su sabor.","Vierte el caldo o agua caliente hasta cubrir los ingredientes. Sube el fuego hasta que hierva suavemente, después bájalo y tapa parcialmente. Cocina hasta que las verduras se atraviesen fácilmente con un tenedor; añade las verduras delicadas o la pasta en el momento que corresponda para que no se deshagan.","Prueba y ajusta la sal. Para una crema, tritura con cuidado y añade líquido poco a poco hasta conseguir la textura deseada; para una sopa con trozos, deja todo entero. Si utilizas lácteos, incorpóralos al final a fuego bajo sin dejar que hiervan con fuerza. Sirve cuando esté caliente, no hirviendo."],
bake:["Precalienta el horno a 190 °C, con calor arriba y abajo, salvo que la receta indique otra temperatura. Lava y seca los ingredientes. Corta las verduras en piezas de grosor parecido; seca bien la proteína para favorecer el dorado. Engrasa ligeramente la bandeja o utiliza papel de horno.","Coloca primero en la bandeja los ingredientes que necesitan más tiempo. Añade aceite y condimentos y mezcla para cubrirlos ligeramente. Distribuye todo en una sola capa, dejando espacio entre las piezas; si la bandeja queda llena, utiliza dos para evitar que los alimentos se cuezan al vapor.","Hornea en la altura central. A mitad del tiempo, gira la bandeja y remueve o voltea las piezas para que se doren de forma uniforme. Comprueba la cocción con un tenedor y, si hay pollo, mide 74 °C en la parte más gruesa sin tocar el hueso. No te guíes solo por el color exterior.","Retira cuando las verduras estén tiernas y la superficie dorada. Deja reposar la carne 3–5 minutos antes de cortarla para conservar sus jugos. Si algunos ingredientes se doran demasiado pronto, cúbrelos flojamente con papel de aluminio y continúa hasta que el centro esté cocido."],
pasta:["Pon una olla grande con abundante agua al fuego. Cuando hierva, añade sal y después la pasta. Remueve durante el primer minuto para evitar que se pegue y cuécela el tiempo indicado en el paquete, probándola un minuto antes si la quieres al dente. Antes de escurrir, reserva una taza del agua de cocción.","Mientras se cuece la pasta, prepara la salsa. Pica la cebolla y el ajo finamente. Calienta una sartén a fuego medio con aceite; cocina la cebolla 3–4 minutos hasta que esté blanda, añade el ajo 30 segundos y luego incorpora el ingrediente principal de la salsa. Cocina hasta que esté tierno y bien caliente. Si la lista incluye especias en polvo, añade solo esas especias y evita que se quemen.","Escurre la pasta sin enjuagarla y pásala directamente a la sartén con la salsa. Añade un chorrito del agua reservada y mezcla a fuego bajo durante 1 minuto. El almidón del agua ayuda a que la salsa se adhiera; agrega más poco a poco si queda seca.","Prueba y ajusta sal y pimienta. Añade queso, hierbas o un toque de aceite solo si corresponden a la receta. Sirve enseguida. La salsa debe envolver la pasta, no quedar acumulada como líquido en el fondo."],
cold:["Lava y seca cuidadosamente todos los ingredientes frescos.","Corta o machaca los ingredientes según la textura propia del plato.","Mezcla con el aliño y los condimentos tradicionales; ajusta la acidez y la sazón.","Refrigera brevemente si corresponde y sirve fresco."],
fry:["Corta los ingredientes en tamaños uniformes y seca bien las superficies para evitar salpicaduras. Si vas a empanar, prepara tres recipientes separados: harina, huevo batido y pan rallado. Sazona antes de empezar y deja las piezas listas en una bandeja.","Vierte aceite suficiente para cubrir el fondo de la sartén y calienta a fuego medio. Está listo cuando una pequeña miga burbujea al contacto, sin que el aceite humee. Cocina pocas piezas por tanda: si llenas la sartén, baja la temperatura y el alimento absorbe más aceite.","Coloca las piezas alejándolas de ti. Dóralas por el primer lado sin moverlas constantemente y dales la vuelta cuando se desprendan con facilidad. Ajusta el fuego para que el exterior no se queme antes de que el interior esté cocido. En pollo, comprueba 74 °C en el centro.","Retira con pinzas y deja escurrir sobre una rejilla o papel absorbente. Cocina las siguientes tandas y deja que el aceite recupere temperatura entre ellas. Sirve recién hecho; no apiles las piezas si quieres conservar el crujiente."],
grill:["Corta la proteína o las verduras en piezas de grosor uniforme. Mezcla el aliño indicado y distribúyelo por todas las caras. Si contiene limón o vinagre, no prolongues demasiado el marinado de piezas pequeñas porque puede cambiar su textura. Seca el exceso de marinada antes de llevarla a la plancha.","Calienta una plancha o sartén amplia a fuego medio-alto durante 2–3 minutos y úntala con una película fina de aceite. Debe estar caliente para dorar, pero no humeante. Coloca las piezas dejando espacio entre ellas.","Deja que se doren antes de girarlas; moverlas continuamente impide que formen costra. Cocina el segundo lado hasta alcanzar el punto seguro: el pollo debe llegar a 74 °C en el centro. Las verduras estarán listas cuando estén doradas por fuera y tiernas al pincharlas.","Retira a un plato limpio y deja reposar la carne 3–5 minutos. No reutilices el plato ni el aliño que estuvieron en contacto con proteína cruda. Sirve con los acompañamientos propios de la receta."],
dumpling:["Prepara el relleno picando muy fino los ingredientes y mezclándolos hasta integrar.","Forma la masa o utiliza discos preparados; coloca una pequeña porción de relleno en cada uno.","Humedece los bordes, pliega y sella firmemente para que no se abran.","Cocina al vapor, hervidos o en sartén según el estilo, hasta que el relleno esté completamente cocido."],
pancake:["Mezcla los ingredientes secos y líquidos por separado; une sin batir en exceso.","Deja reposar la masa unos minutos para que tome cuerpo.","Vierte porciones en una sartén antiadherente a fuego medio-bajo.","Voltea cuando aparezcan burbujas o los bordes estén firmes y cocina el otro lado."],
dessert:["Comprueba en la receta si el postre se cocina al horno o en una olla; prepara el equipo adecuado antes de mezclar los ingredientes.","Mezcla los ingredientes en el orden indicado hasta obtener una preparación homogénea.","Cocina al horno o a fuego suave hasta que cuaje o alcance la textura deseada.","Deja enfriar y refrigera si la receta lo requiere antes de servir."],
steam:["Prepara los ingredientes y corta las verduras en piezas de tamaño similar.","Coloca en una vaporera o cesta sobre agua hirviendo, sin que los alimentos toquen el agua.","Cocina tapado hasta que estén tiernos y la proteína completamente cocida.","Sirve caliente con el acompañamiento tradicional."],
stir:["Ten todos los ingredientes cortados y listos antes de encender el fuego.","Calienta un wok o sartén amplia y saltea primero la proteína hasta que esté cocida; retírala si hace falta.","Saltea las verduras a fuego alto para que queden tiernas pero no deshechas.","Devuelve todo a la sartén, añade el arroz o la salsa y mezcla hasta que esté bien caliente."],
taco:["Prepara el relleno: cocina la proteína o las verduras con cebolla, ajo y condimentos.","Calienta las tortillas en una sartén seca hasta que estén flexibles.","Rellena cada tortilla y añade los ingredientes frescos y la salsa correspondiente.","Sirve de inmediato con limón y acompañamientos."],
plate:["Prepara cada componente por separado, respetando sus tiempos de cocción.","Cocina las legumbres o cereales hasta que estén tiernos y prepara la proteína completamente.","Dora o cocina los acompañamientos y prepara una salsa sencilla si corresponde.","Sirve cada componente en el plato, manteniendo su presentación tradicional."],
mash:["Pela y corta los ingredientes principales en trozos similares.","Cuécelos en agua hasta que estén muy tiernos y se puedan aplastar fácilmente.","Escurre, reserva un poco del líquido y machaca hasta obtener la textura deseada.","Acompaña con el sofrito o guarnición tradicional y sirve caliente."]
};
const recipeSpecificSteps={
"paella-valenciana":["Prepara el pollo y el conejo en trozos, corta las judías verdes y ralla los tomates. Ten a mano el garrofón, el arroz, el pimentón, el azafrán, el aceite, el agua y la sal.","Calienta el aceite en una paellera amplia. Dora bien el pollo y el conejo por todos sus lados. Añade las judías verdes y sofríelas; aparta un momento del fuego para incorporar el pimentón sin quemarlo y agrega enseguida el tomate rallado.","Cuando el tomate esté sofrito, vierte el agua. Añade el garrofón y la sal y cuece a fuego medio para que se cocinen las carnes y se forme un caldo sabroso. Mantén el nivel de líquido y deja que reduzca hasta la proporción adecuada para el arroz.","Añade el azafrán y distribuye el arroz de manera uniforme. Cocina sin remover: unos 5 minutos a fuego fuerte, 5 a fuego medio y termina a fuego suave durante 5–8 minutos, hasta que el arroz esté tierno y el líquido se haya absorbido.","Retira del fuego y deja reposar 5 minutos antes de servir. La paella debe quedar seca, con el grano suelto; no la remuevas durante la cocción."],
"risotto-champinones":["Limpia los champiñones con un paño húmedo y córtalos en láminas. Pica la cebolla y el ajo. Mantén el caldo caliente en una olla aparte; el risotto necesita añadirlo poco a poco.","Derrite una cucharada de mantequilla o calienta aceite en una olla a fuego medio. Dora los champiñones 4–5 minutos hasta que suelten el agua y tomen color. Retíralos. En la misma olla cocina la cebolla 3 minutos y añade el ajo 30 segundos.","Incorpora el arroz y remueve 1–2 minutos hasta que los bordes se vean ligeramente translúcidos. Añade un cucharón de caldo caliente y remueve con frecuencia hasta que casi se absorba.","Continúa añadiendo caldo de cucharón en cucharón, removiendo y esperando a que se absorba antes de añadir más. Cocina unos 18–20 minutos; el arroz debe quedar cremoso y al dente, no seco ni convertido en sopa.","Devuelve los champiñones, añade el queso rallado y mezcla fuera del fuego. Ajusta sal y pimienta. Deja reposar 1 minuto y sirve inmediatamente."],
"carbonara":["Corta el guanciale en tiras. Ralla el pecorino romano y mezcla la mayor parte con las yemas de huevo y abundante pimienta negra hasta formar una crema espesa.","Pon agua abundante a hervir y añade sal con moderación. Cuece la pasta hasta que quede al dente; reserva una taza del agua de cocción antes de escurrir.","Dora el guanciale en una sartén a fuego medio hasta que esté crujiente y haya soltado su grasa. Apaga el fuego y deja que la sartén pierda parte del calor; reserva la grasa en la sartén.","Pasa la pasta caliente a la sartén y mezcla para impregnarla. Añade un poco de agua de cocción y, fuera del fuego, incorpora la crema de yemas y pecorino mientras remueves rápidamente.","Ajusta la textura con pequeñas cantidades de agua de cocción hasta obtener una salsa cremosa, sin cuajar el huevo. Sirve enseguida con el resto del pecorino y pimienta."],
"pizza-margarita":["Para dos pizzas medianas, mezcla la levadura seca con el agua tibia (no caliente) y deja reposar 5 minutos. Añade la harina y la sal; mezcla y amasa 8–10 minutos hasta obtener una masa lisa. Incorpora el aceite al final.","Cubre la masa y deja fermentar hasta que aumente claramente de volumen, aproximadamente 60–90 minutos según la temperatura. Divide en dos bolas y deja reposar 15 minutos.","Estira cada bola con las manos sobre una superficie ligeramente enharinada, conservando un borde algo más grueso. Extiende una capa fina de tomate triturado y reparte la mozzarella bien escurrida.","Precalienta el horno a su temperatura máxima (idealmente 250 °C o más) con una bandeja o piedra dentro. Hornea cada pizza 7–12 minutos, hasta que el borde esté dorado y el queso fundido.","Al salir del horno, añade hojas de albahaca fresca y un hilo de aceite de oliva. Deja reposar un minuto, corta y sirve."],
"croquetas-pollo":["Desmenuza o pica muy fino el pollo ya cocido. Derrite la mantequilla en una cazuela a fuego medio, añade la harina y cocina 2 minutos removiendo para que pierda el sabor a crudo sin dorarse.","Vierte la leche poco a poco, batiendo para evitar grumos. Cocina a fuego medio-bajo, removiendo continuamente, hasta obtener una bechamel muy espesa. Añade el pollo, sal y una pizca de nuez moscada; mezcla.","Extiende la masa en una fuente, cúbrela a contacto y refrigera al menos 3 horas, hasta que esté firme. Forma croquetas del mismo tamaño.","Prepara tres platos: harina, huevos batidos y pan rallado. Pasa cada croqueta primero por harina, después por huevo y finalmente por pan rallado. Refrigera 15–20 minutos para fijar el rebozado.","Calienta aceite abundante a 170–175 °C y fríe las croquetas por tandas hasta que estén doradas. Escurre sobre una rejilla o papel absorbente y deja reposar un minuto antes de servir."],
"pierogi-carne":["Prepara primero el relleno: pica finamente la cebolla y sofríela con un poco de aceite hasta que esté transparente. Añade la carne molida, deshaz los grumos y cocina hasta que no quede ninguna parte rosada y alcance 71 °C en el centro. Sazona y deja enfriar por completo; un relleno frío facilita el formado.","Mezcla la harina con el huevo y la sal. Añade agua tibia poco a poco (aproximadamente 150 ml, quizá algo más o menos) y amasa 8–10 minutos, hasta obtener una masa lisa, elástica y no pegajosa. Tápala y déjala reposar 20–30 minutos.","Divide la masa en dos y mantén cubierta la parte que no uses. Estira la otra muy fina, de unos 2 mm, sobre una superficie ligeramente enharinada. Corta círculos de 7–8 cm; vuelve a estirar los recortes.","Pon una cucharadita de relleno frío en el centro de cada círculo. Humedece apenas el borde con agua, dobla en media luna y presiona firmemente para sellar; comprueba que no quede aire ni relleno en la unión.","Cuece los pierogi por tandas en abundante agua con sal a hervor suave. Cuando floten, déjalos 2–3 minutos más y retíralos con espumadera. Abre uno para comprobar que la masa está cocida y sirve calientes; puedes acompañarlos con cebolla dorada, preparada aparte."],
"bigos":["Pon las setas secas en un cuenco, cúbrelas con agua caliente y déjalas hidratar 20–30 minutos. Escúrrelas, reserva el líquido colado y pícalas. Si el chucrut está demasiado ácido, enjuágalo brevemente y escúrrelo; después córtalo un poco. Corta también la col blanca fresca en tiras finas.","Corta el cerdo en cubos y la salchicha ahumada en rodajas. Calienta el aceite en una olla pesada y dora el cerdo por tandas. Añade la cebolla picada y cocina 4 minutos; incorpora la salchicha y deja que tome color.","Agrega la col fresca, el chucrut, el tomate, las setas, las ciruelas pasas y las hojas de laurel. Vierte parte del líquido de las setas y un poco de agua hasta que el fondo quede húmedo; mezcla y lleva a hervor suave.","Tapa parcialmente y cocina a fuego muy bajo unas 3 horas, removiendo de vez en cuando y añadiendo agua si se seca. La carne debe quedar tierna y ambas coles muy suaves; el guiso debe ser espeso, no caldoso.","Retira el laurel, prueba y ajusta sal y pimienta. Si puedes, deja reposar y recalienta antes de servir: el bigos gana sabor después de reposar."],
"zurek":["Calienta el caldo en una olla. Añade el ajo y la cebolla picados junto con la mejorana y cocina a hervor suave 10 minutos para perfumarlo.","Incorpora la salchicha blanca polaca y cocina suavemente 15–20 minutos, hasta que esté completamente cocida. Retírala, córtala en rodajas y resérvala caliente.","Remueve bien el zakwas de centeno para repartir la harina fermentada y viértelo poco a poco en el caldo, mezclando. Cocina a fuego bajo 5–10 minutos; evita un hervor fuerte para que la sopa no pierda su textura.","Cuece los huevos aparte hasta que estén duros, enfría, pela y corta por la mitad. Ajusta la sopa con sal y pimienta después de probarla, porque el caldo y la salchicha ya pueden aportar sal.","Sirve el żurek caliente con las rodajas de salchicha blanca y medio huevo en cada cuenco."],
"placki-ziemniaczane":["Pela las patatas y la cebolla. Rállalas finamente y coloca la mezcla en un paño limpio; exprime el exceso de líquido para que las tortitas no queden aguadas.","Mezcla la patata y la cebolla ralladas con los huevos, la harina y una pizca de sal. La masa debe quedar húmeda pero no líquida.","Calienta una capa fina de aceite en una sartén a fuego medio. Coloca cucharadas de masa y aplánalas formando tortitas de ½ cm de grosor.","Fríe 3–4 minutos por lado, regulando el fuego para que se doren sin quemarse y la patata se cocine por dentro. Retira cuando estén crujientes y bien hechas.","Escurre sobre papel y sirve calientes, por ejemplo con yogur natural o crema agria si está disponible."],
"ceviche":["Utiliza pescado vendido expresamente para consumo en crudo y que haya recibido el tratamiento de congelación exigido por las recomendaciones sanitarias. Mantenlo refrigerado hasta prepararlo. El zumo de lima no destruye de forma fiable los parásitos ni las bacterias.","Corta el pescado en cubos pequeños con utensilios limpios. Corta la cebolla roja en plumas finas, pica el ají y el cilantro y exprime las limas justo antes de mezclar.","Coloca el pescado en un recipiente frío y no reactivo. Añade sal y el ají; mezcla y vierte el zumo de lima. Mantén refrigerado y marina brevemente, sabiendo que el cítrico modifica la textura pero no vuelve seguro un pescado que no lo era.","Incorpora la cebolla roja y el cilantro. Prueba y ajusta la sal. Mantén el ceviche refrigerado hasta el momento de servir y no lo dejes a temperatura ambiente.","Sirve inmediatamente en platos fríos. No guardes sobrantes durante mucho tiempo ni ofrezcas pescado crudo a personas embarazadas, niños pequeños, mayores o inmunodeprimidas."],
"lomo-saltado":["Corta la carne de res en tiras finas contra la fibra. Corta la patata en bastones, el tomate en gajos y la cebolla en plumas gruesas; pica el ajo y el cilantro. Seca la carne antes de cocinar.","Fríe las patatas en parte del aceite caliente hasta que estén doradas y tiernas; escúrrelas. Para reducir aceite, también puedes hornearlas, aunque la textura será distinta.","Calienta una sartén o wok hasta que esté muy caliente. Añade una cucharada de aceite y saltea la carne en tandas pequeñas para dorarla rápidamente; sazona con sal y retírala a un plato.","En la misma sartén añade un poco de aceite y saltea el ajo, la cebolla y el tomate 1–2 minutos, manteniéndolos firmes. Devuelve la carne y agrega la salsa de soja y el vinagre; mezcla a fuego alto unos segundos.","Incorpora las patatas y el cilantro al final para que no se deshagan. Sirve de inmediato con el arroz caliente."],
"ajiaco":["Pon el pollo en una olla con agua o caldo, cebolla y ajo. Lleva a hervor suave y retira la espuma de la superficie.","Añade las patatas más firmes primero y cocina a fuego medio-bajo. Incorpora las variedades que se deshacen después para que espesen el caldo; añade las mazorcas en trozos.","Cocina hasta que el pollo alcance 74 °C en el centro y las patatas estén muy blandas. Retira el pollo, desmenúzalo y vuelve a incorporarlo.","Remueve algunas patatas contra el borde de la olla para espesar el caldo. Ajusta sal y cocina unos minutos más hasta obtener una sopa espesa, no un puré.","Sirve caliente con los acompañamientos tradicionales disponibles, como crema, alcaparras y aguacate, aparte para que cada persona los añada."],
"sancocho":["Corta el pollo en piezas, pela y trocea la patata, la yuca y el plátano en porciones grandes. Divide la mazorca en trozos y pica la cebolla.","Coloca el pollo y la cebolla en una olla grande con agua suficiente para cubrir. Lleva a hervor suave y retira la espuma que aparezca.","Añade primero la yuca y el plátano, que necesitan más tiempo; incorpora después la patata y el maíz según su tamaño. Mantén un hervor suave y tapa parcialmente.","Cocina hasta que el pollo alcance 74 °C en el centro y los tubérculos se atraviesen fácilmente con un tenedor. Retira cualquier hueso suelto y ajusta la sal.","Deja reposar 5 minutos y sirve con caldo y piezas de pollo y tubérculos en cada plato."],
"patacones":["Pela los plátanos verdes y córtalos en trozos gruesos de 3–4 cm. Calienta aceite a fuego medio, suficiente para cubrirlos parcialmente.","Fríe los trozos 3–4 minutos por lado hasta que estén amarillos y blandos, sin dorarlos demasiado. Retira y deja escurrir un momento.","Aplasta cada trozo entre dos superficies planas hasta formar discos de aproximadamente 1 cm. Hazlo mientras aún estén calientes, pero sin quemarte.","Vuelve a freír los discos a fuego medio-alto hasta que queden dorados y crujientes por ambos lados. Retira y escurre.","Machaca el ajo con una pizca de sal y mézclalo con unas cucharadas de agua; pincela ligeramente los patacones si deseas ese sabor. Sirve calientes."],
"arroz-leche":["Lava brevemente el arroz. Ponlo en una cazuela con agua suficiente para cubrirlo, una pizca de sal, la corteza de limón y la canela en rama. Cocina a fuego bajo hasta que el agua casi se absorba.","Calienta la leche aparte sin dejar que hierva con fuerza. Añade una parte al arroz y continúa cocinando lentamente, removiendo con frecuencia para que no se pegue.","Cuando el arroz absorba la leche y espese, incorpora más leche caliente poco a poco. Mantén un hervor muy suave hasta que el grano esté tierno y la mezcla cremosa; puede tardar 35–50 minutos según el arroz.","Cuando el arroz esté tierno, añade el azúcar y la mantequilla. Remueve hasta que se disuelvan y retira la canela y la corteza de limón.","Reparte en cuencos y deja templar. Sirve tibio o frío; al enfriarse espesará, por lo que puedes añadir un poco de leche antes de servir si lo prefieres más cremoso."],
"flan-huevo":["Precalienta el horno a 160 °C. Prepara una fuente profunda para baño María y calienta agua aparte.","Para el caramelo, derrite azúcar en una sartén pequeña a fuego medio sin remover constantemente; mueve la sartén cuando se funda y tome color ámbar. Vierte con cuidado en el molde y cubre la base.","Bate los huevos con la leche y el azúcar restante solo hasta integrar, evitando incorporar demasiada espuma. Pasa la mezcla por un colador al molde caramelizado.","Coloca el molde dentro de la fuente y vierte agua caliente hasta llegar aproximadamente a la mitad de su altura. Hornea 45–60 minutos, hasta que los bordes estén cuajados y el centro tiemble ligeramente.","Retira el molde del baño María, deja enfriar y refrigera al menos 4 horas. Pasa un cuchillo fino por el borde y desmolda sobre un plato para que caiga el caramelo."]
};
Object.assign(recipeSpecificSteps,{
"fabada-asturiana":["Pon las fabes en remojo en abundante agua fría durante 10–12 horas. Escúrrelas. Si el lacón está muy salado, desálalo previamente según las indicaciones del producto.","Coloca las fabes en una olla y cúbrelas con agua fría. Añade chorizo, morcilla, lacón, panceta, cebolla, ajo y laurel. Lleva lentamente a ebullición y retira la espuma.","Cocina a fuego muy suave, sin remover con cuchara, durante unas 2–3 horas o hasta que las fabes estén tiernas. Si necesitan más líquido, añade pequeñas cantidades de agua fría; mueve la olla suavemente para que el caldo ligue.","Añade el azafrán hacia el final. Prueba antes de salar, porque el compango aporta sal. Retira la cebolla y el ajo si lo prefieres.","Deja reposar 10 minutos. Sirve las fabes calientes con las carnes troceadas y el caldo ligado."],
"patatas-riojana":["Pela las patatas y córtalas chascándolas en trozos medianos. Corta el chorizo en rodajas, la cebolla en dados, el pimiento verde en tiras y el pimiento rojo seco en trozos; pica el ajo y el perejil.","Calienta aceite de oliva en una cazuela. Sofríe la cebolla y los pimientos a fuego medio-bajo hasta que se ablanden. Añade el ajo y cocina unos segundos.","Retira un momento la cazuela del fuego, incorpora el pimentón y remueve para que no se queme. Añade el chorizo y las patatas chascadas; mezcla para impregnarlas.","Cubre casi por completo con caldo caliente, añade el laurel y cocina 25–30 minutos a fuego suave. Incorpora la guindilla durante los últimos 5 minutos si deseas un punto picante.","Maja o mezcla el perejil con una pizca de sal y un poco de ajo si se desea, incorpóralo al guiso. Comprueba que las patatas estén tiernas, ajusta la sal con prudencia y sirve caliente."],
"pollo-chilindron":["Corta el pollo en piezas, seca la piel y sazona ligeramente. Corta los pimientos en tiras, la cebolla en plumas, pica el ajo y trocea los tomates. Corta el jamón serrano en tiras.","Dora el pollo por tandas en una cazuela con aceite de oliva caliente. Retíralo cuando esté bien dorado por fuera; terminará de cocinarse en la salsa.","En la misma cazuela sofríe la cebolla y los pimientos. Añade el ajo y el jamón serrano y cocina un minuto; incorpora el tomate y deja que reduzca.","Vierte el vino blanco y deja que hierva unos minutos para evaporar el alcohol. Devuelve el pollo con sus jugos, tapa y cocina a fuego bajo 20–30 minutos, hasta que esté completamente hecho.","Comprueba que el pollo alcance 74 °C en la parte más gruesa. Destapa y reduce la salsa si está demasiado líquida. Prueba antes de añadir más sal, porque el jamón ya aporta sazón."],
"merluza-verde":["Seca los lomos de merluza y sazónalos ligeramente. Pica finamente el ajo y el perejil. Disuelve la harina en un poco de caldo frío para evitar grumos.","Calienta el aceite de oliva en una cazuela amplia y sofríe el ajo a fuego bajo durante 20–30 segundos, sin dejar que se dore.","Añade la harina disuelta y remueve. Vierte poco a poco el resto del caldo de pescado, removiendo hasta obtener una salsa ligera; incorpora la mitad del perejil.","Coloca la merluza en una sola capa dentro de la salsa. Cocina a fuego suave unos 3–4 minutos por lado, según el grosor, moviendo la cazuela con cuidado para ligar la salsa.","Retira cuando el pescado esté opaco y se separe en lascas. Añade el perejil restante, prueba la sal y sirve enseguida. No prolongues la cocción porque la merluza se seca."],
"salmorejo":["Lava los tomates, retira el pedúnculo y trocéalos. Pela el ajo, retira el germen si quieres un sabor más suave y corta el pan en dados.","Tritura los tomates con el ajo, el vinagre de Jerez y la sal hasta obtener un puré. Añade el pan y deja reposar unos minutos para que se empape con el jugo del tomate.","Tritura de nuevo y vierte el aceite de oliva en hilo fino mientras bates para emulsionar. Debe quedar una crema espesa, lisa y homogénea.","Prueba y ajusta la sal y el vinagre. Pasa por un colador fino si buscas una textura más sedosa y refrigera tapado al menos una hora.","Cuece los huevos hasta que estén duros, enfríalos, pélalos y pícalos. Sirve el salmorejo bien frío con el huevo y el jamón serrano picados por encima."],
"lasana-carne":["Pica cebolla y ajo. Sofríelos en aceite de oliva a fuego medio hasta que estén transparentes. Añade la carne molida, deshaz los grumos y cocina hasta que se dore. Incorpora el tomate y reduce 20–25 minutos hasta lograr un ragú espeso.","Para la bechamel, derrite mantequilla, añade harina y cocina 1–2 minutos removiendo. Incorpora leche poco a poco, batiendo para evitar grumos; cocina hasta que cubra el dorso de una cuchara.","Comprueba si las láminas requieren precocción según el paquete. En una fuente alterna ragú, pasta y bechamel; termina con bechamel y queso.","Hornea a 180 °C durante 30–40 minutos, hasta que burbujee y la superficie esté dorada. Si se dora demasiado pronto, cubre flojamente con aluminio.","Deja reposar 15 minutos antes de cortar para que las capas se asienten y no se desarmen."],
"gnocchi-patata":["Cuece las patatas enteras con piel hasta que un cuchillo entre sin resistencia. Escurre, pela en caliente y pásalas por un prensapatatas; extiende el puré para que pierda vapor.","Cuando esté templado, añade el huevo y la harina poco a poco. Mezcla solo lo necesario para formar una masa suave; si la trabajas demasiado, los ñoquis quedarán duros.","Divide la masa, forma cilindros de unos 2 cm y corta piezas de 2 cm. Pásalas por un tenedor o una tabla para ñoquis si quieres marcarles surcos; espolvorea ligeramente con harina para que no se peguen.","Para la salsa, pela o ralla los tomates y pica el ajo. Calienta el aceite en una sartén, sofríe el ajo unos 20–30 segundos sin dejar que se dore y añade el tomate. Sala y cocina destapado a fuego medio-bajo durante 15–20 minutos, removiendo, hasta que se reduzca y tenga textura de salsa. Si queda demasiado espesa, añade un poco de agua.","Hierve abundante agua con sal y cocina los ñoquis por tandas. Cuando suban a la superficie, espera unos 30 segundos y retíralos con una espumadera. Pásalos directamente a la sartén con la salsa, mezcla con cuidado durante un minuto y sirve con el queso rallado."],
"minestrone":["Pica cebolla, ajo y zanahoria en dados pequeños; corta el calabacín algo mayor para que no se deshaga. Enjuaga y escurre las alubias cocidas.","Sofríe cebolla y zanahoria 5 minutos en aceite. Añade ajo y tomate y cocina hasta que el tomate pierda el sabor crudo.","Incorpora las verduras firmes y el caldo. Cocina a hervor suave 10–12 minutos; añade después calabacín y alubias.","Agrega la pasta pequeña y cocina el tiempo indicado en el paquete. Si la sopa espesa demasiado, añade caldo caliente.","Ajusta sal y pimienta. Sirve con aceite de oliva y queso si están incluidos; las verduras deben conservar su forma."],
"moussaka":["Corta las berenjenas en rodajas de 1 cm, espolvorea con sal y deja reposar 20 minutos. Sécalas y ásalas con un poco de aceite a 220 °C hasta que estén tiernas. Cuece las rodajas de patata 5–7 minutos y escúrrelas.","Para el ragú, sofríe la cebolla en aceite. Añade el cordero molido, sazona con pimienta negra y dóralo; incorpora el ajo, el tomate, el vino tinto, el orégano, la canela y el laurel. Si el tomate está muy ácido, añade el azúcar indicado. Cocina a fuego bajo hasta que la salsa espese y el alcohol se evapore. Retira el laurel.","Prepara la bechamel: derrite la mantequilla, incorpora la harina y cocina un minuto. Añade la leche poco a poco sin dejar de batir hasta que espese. Retira del fuego, incorpora el parmesano, una pizca de nuez moscada y las yemas o huevos batidos, mezclando rápido para que no cuajen.","En una fuente aceitada coloca una capa de patata, una de berenjena y el ragú de carne. Cubre con el resto de berenjena y extiende la bechamel por encima.","Hornea a 180 °C durante 40–45 minutos, hasta que la superficie esté dorada y el centro burbujee. Deja reposar al menos 20 minutos antes de cortar para que las capas se asienten."],
"falafel":["Usa garbanzos secos remojados 12–18 horas y muy bien escurridos; los garbanzos cocidos de lata tienen demasiada humedad para esta textura tradicional.","Procesa garbanzos, cebolla, ajo y perejil en pulsos cortos. Añade la sal y mezcla. La preparación debe quedar granulada y cohesionarse al apretarla, no convertirse en puré liso.","Refrigera 30–60 minutos. Forma bolas o discos compactos del mismo tamaño; vuelve a enfriar si se desmoronan.","Fríe pocas piezas por tanda en aceite a 170–175 °C durante 3–4 minutos, girándolas hasta dorar. Evita que el exterior se oscurezca antes de calentarse el centro.","Escurre sobre rejilla y sirve caliente."],
"butter-chicken":["Corta el pollo en trozos regulares. Mézclalo con yogur, parte del ajo y jengibre, garam masala, comino, chile, pimienta negra y sal. Marina en refrigeración al menos 30 minutos.","Dora el pollo por tandas en una sartén caliente con aceite vegetal. No llenes la sartén para que se dore en vez de soltar agua. Retira y reserva; terminará de cocinarse en la salsa.","Sofríe la cebolla en la misma sartén hasta que esté blanda. Añade el ajo y el jengibre restantes, el comino y el garam masala; remueve 30 segundos. Incorpora el tomate concentrado y cocina unos minutos.","Añade un poco de agua y cocina la salsa 8–10 minutos. Tritúrala si deseas una textura lisa. Devuelve el pollo y cocina a fuego suave hasta que alcance 74 °C en el centro.","Incorpora la mantequilla y la nata al final, a fuego bajo, sin dejar que hierva con fuerza. Ajusta sal y sirve con arroz basmati; el arroz debe prepararse como acompañamiento y no mezclarse en la salsa."],
"dal-tadka":["Enjuaga las lentejas y cuécelas en agua a hervor suave hasta que estén tiernas y cremosas. Añade agua caliente si espesan demasiado; reserva.","Pica la cebolla, el tomate, el ajo y el jengibre. Calienta aceite de oliva en una sartén pequeña; añade las semillas de mostaza y espera a que empiecen a saltar.","Incorpora la cebolla y cocina hasta que se dore. Añade ajo y jengibre; remueve unos segundos. Agrega comino, cúrcuma y chile seco, y remueve brevemente sin quemar las especias.","Añade el tomate y cocina hasta que se reduzca y el aceite aparezca ligeramente en los bordes. Vierte este sofrito sobre las lentejas y mezcla.","Hierve suavemente 3–5 minutos para integrar sabores. Ajusta la sal y termina con cilantro fresco picado. La consistencia debe ser cremosa y fluida."],
"pad-thai":["Hidrata los fideos de arroz según el paquete hasta que estén flexibles pero aún firmes; escúrrelos. Mezcla en un cuenco la pasta de tamarindo, la salsa de pescado y el azúcar con 2 cucharadas de agua. Corta el pollo y la zanahoria en tiras, pica la cebolla y el ajo, y deja listos los brotes y la cebolleta.","Calienta un wok amplio a fuego alto con una cucharada de aceite. Saltea el pollo en tandas hasta que alcance 74 °C en el centro; retíralo a un plato.","Añade el resto del aceite y el ajo; cocina unos segundos. Incorpora la cebolla y la zanahoria y saltea 2 minutos. Empuja las verduras a un lado, añade los huevos batidos y remueve hasta que estén cuajados.","Agrega los fideos y la salsa de tamarindo. Saltea y mezcla con pinzas hasta que los fideos absorban la salsa y estén tiernos. Devuelve el pollo, añade los brotes de soja y la mitad de la cebolleta; mezcla 1 minuto más.","Sirve inmediatamente con cacahuetes picados, el resto de la cebolleta y gajos de lima. Prueba antes de añadir sal: la salsa de pescado ya aporta bastante." ],
"teriyaki":["Corta el pollo en piezas de grosor uniforme y sécalas. Mezcla la salsa de soja, el azúcar, el ajo picado, el zumo de limón y 2 cucharadas de agua hasta disolver el azúcar.","Calienta el aceite en una sartén a fuego medio-alto. Dora el pollo por ambos lados, sin amontonar las piezas.","Baja el fuego y vierte la mezcla de soja. Cocina suavemente, girando el pollo para glasearlo, hasta que la salsa se reduzca y el pollo alcance 74 °C en el centro.","Si la salsa se espesa antes de que el pollo esté cocido, añade una cucharada de agua y continúa a fuego suave. No dejes que el azúcar se queme.","Deja reposar dos minutos y sirve con arroz y la salsa brillante por encima."],
"bibimbap":["Cuece el arroz y mantenlo caliente. Corta zanahoria y champiñones en tiras; lava y seca la espinaca. Prepara cada verdura por separado para conservar color y textura.","Saltea zanahoria 2–3 minutos y reserva. Dora los champiñones hasta que pierdan el agua; saltea la espinaca solo hasta que se marchite. Sazona cada componente por separado.","Prepara la salsa indicada. Cocina el huevo en una sartén aparte hasta que la clara esté cuajada; si se necesita cocción completa, cuaja también la yema.","Reparte arroz en cuencos y coloca las verduras en grupos separados alrededor. Sitúa el huevo en el centro y añade la salsa en cantidad moderada.","Mezcla todos los componentes justo antes de comer para que el arroz se impregne de la salsa. Sirve caliente."],
"enchiladas":["Cuece el pollo con la mitad de la cebolla y sal en agua suave hasta que alcance 74 °C en el centro. Desmenúzalo y reserva un poco del caldo.","Hidrata los chiles guajillo sin semillas en agua caliente durante 10 minutos. Escúrrelos y tritúralos con los tomates, el ajo, el resto de la cebolla y un poco del caldo de pollo. Cocina la salsa 8–10 minutos y ajusta la sal.","Pasa las tortillas de maíz brevemente por una sartén con una película de aceite para volverlas flexibles. Rellena cada una con pollo desmenuzado y enrolla.","Coloca las enchiladas juntas en una fuente, cúbrelas con la salsa roja y el queso rallado. Hornea a 190 °C durante 10–15 minutos, hasta que estén calientes y el queso fundido.","Sirve inmediatamente, con un poco más de salsa por encima si queda. Las tortillas deben quedar jugosas, pero conservar su forma."],
"pozole":["Si utilizas maíz pozolero seco, remójalo y cuécelo según las instrucciones del producto hasta que empiece a abrirse; con maíz pozolero precocido, sigue el tiempo indicado en el envase. No uses maíz dulce de lata.","Pon el cerdo en una olla con agua, media cebolla y parte del ajo. Lleva a hervor suave, retira la espuma y cocina hasta que la carne esté tierna. Retira, desmenuza y reserva el caldo.","Retira semillas y tallos de los chiles guajillo y ancho. Hidrátalos en agua caliente 15 minutos; tritúralos con el resto del ajo, un trozo de cebolla y un poco de caldo. Cuela la salsa.","Añade al caldo el maíz pozolero cocido y la salsa de chile. Incorpora orégano y laurel; cocina a fuego bajo 30–40 minutos para integrar sabores. Devuelve el cerdo y calienta 5 minutos más.","Ajusta la sal y sirve con repollo finamente cortado, rábano en rodajas y limón. Las guarniciones se añaden en cada plato, no se cuecen en la olla."],
"bandeja-paisa":["Prepara cada componente por separado: frijoles, arroz, carne molida, plátano maduro, huevo y aguacate. La bandeja se monta al final, no se cocina todo junto.","Para los frijoles, sofríe cebolla, ajo y tomate en un poco de aceite; incorpora los frijoles cocidos con parte de su caldo, sazona con sal y cocina a fuego bajo hasta espesar.","Dora la carne molida en un poco de aceite y añade un hogao de tomate y cebolla. Sazona y cocina hasta que esté completamente hecha, jugosa y suelta.","Corta el plátano maduro en tajadas y dóralas con parte del aceite a fuego medio hasta caramelizar ambos lados. Fríe el huevo aparte con el aceite restante hasta cuajar la clara.","Sirve en una bandeja amplia con porciones separadas de arroz, frijoles, carne, tajadas, huevo y aguacate. Ajusta la sal de los componentes antes de llevar a la mesa."],
"aji-gallina":["Cuece el pollo con parte de la cebolla y el ajo a hervor suave hasta que alcance 74 °C en el centro. Desmenuza en hebras y reserva el caldo colado.","Remoja el pan en la leche y tritúralo hasta obtener una crema sin grumos.","Calienta el aceite en una sartén. Sofríe el resto de la cebolla picada hasta que esté transparente; añade el ajo restante y la pasta de ají amarillo. Cocina 2–3 minutos, removiendo, para desarrollar el aroma sin quemar el ají.","Incorpora la crema de pan y un poco del caldo reservado. Cocina a fuego bajo, removiendo, hasta espesar; añade el pollo y ajusta la textura con más caldo si queda demasiado densa. Añade sal poco a poco y prueba.","Sirve con el arroz y las patatas cocidas. La salsa debe envolver las hebras de pollo y quedar cremosa, no seca."],
"arroz-chaufa":["Utiliza arroz cocido y frío con los granos separados. Corta el pollo en dados, la zanahoria en cubitos y la cebolla en rodajas finas; separa la parte blanca y verde de la cebolleta. Bate los huevos y mide la salsa de soja antes de empezar.","Calienta un wok a fuego alto con una cucharada de aceite. Saltea el pollo en tandas hasta que esté completamente cocido y alcance 74 °C en el centro; retíralo a un plato limpio.","Añade el resto del aceite y cocina el huevo removiendo para formar trozos pequeños. Incorpora la zanahoria y la parte blanca de la cebolla y saltea 1–2 minutos.","Agrega el arroz frío, extiéndelo y deja que tome calor antes de saltear. Devuelve el pollo y añade la salsa de soja poco a poco por el borde caliente; mezcla hasta repartirla.","Incorpora la parte verde de la cebolleta y mezcla hasta que todo esté muy caliente y los granos sigan sueltos. Prueba antes de añadir sal: la salsa de soja ya aporta sazón."],
"locro":["Corta calabaza y patata en cubos medianos y pica cebolla. Si utilizas maíz o frijoles secos, deben estar remojados y cocidos previamente.","Sofríe la cebolla en aceite a fuego medio hasta transparentar. Añade calabaza y patata y remueve para impregnarlas.","Incorpora maíz y frijoles ya cocidos y cubre parcialmente con caldo caliente. Cocina a hervor suave, removiendo de vez en cuando para evitar que se pegue.","Cuando la calabaza esté muy tierna, aplasta una parte contra la pared de la olla para espesar, dejando otros trozos enteros. Ajusta el líquido para una textura cremosa.","Prueba y ajusta sal. Sirve caliente; si la receta incluye un sofrito especiado, prepáralo aparte y añade al servir."],
"ratatouille":["Corta berenjena, calabacín y pimiento en piezas similares. Sala ligeramente la berenjena y sécala tras 15 minutos para retirar humedad superficial.","Dora las verduras por separado con poco aceite y sin llenar la sartén. Retíralas cuando tengan color pero sigan firmes; así no terminan hervidas.","En la misma sartén cocina cebolla hasta ablandarla. Añade ajo y tomate y reduce 8–10 minutos hasta obtener una base concentrada.","Devuelve las verduras, mezcla con cuidado y cocina tapado a fuego bajo 10–15 minutos, hasta que estén tiernas pero mantengan su forma.","Ajusta sal, pimienta y hierbas incluidas. Deja reposar unos minutos y sirve tibio o caliente."],
"tajine-pollo":["Corta el pollo en piezas y seca la superficie. Corta la cebolla en plumas; pica el ajo y el jengibre. Enjuaga el limón encurtido, retira la pulpa y corta la piel en tiras finas.","Dora el pollo por tandas en una cazuela pesada con aceite. Retira y sofríe la cebolla a fuego medio-bajo hasta que se ablande; añade ajo y jengibre y cocina 1–2 minutos.","Incorpora la miel, las aceitunas, el azafrán y la piel del limón encurtido. Devuelve el pollo a la cazuela y vierte el caldo. Sazona con pimienta y poca sal, porque las aceitunas y el limón ya son salados.","Lleva a hervor suave, tapa y cocina a fuego bajo unos 40–50 minutos, dando vuelta al pollo una vez, hasta que alcance 74 °C en la parte más gruesa y esté tierno.","Destapa y reduce la salsa unos minutos si está muy líquida. Prueba y ajusta la sazón. Sirve caliente con cuscús o pan, ofrecidos como acompañamiento aparte."],
"biryani":["Lava el arroz basmati varias veces hasta que el agua salga casi clara y déjalo en remojo 20 minutos; escúrrelo. Mezcla el pollo con yogur, ajo, jengibre, garam masala, cúrcuma, chile, comino y sal. Marina 30 minutos en refrigeración.","Corta la cebolla en tiras finas. Calienta ghee en una olla y fríe la cebolla hasta que quede dorada; reserva una parte para terminar el plato. Añade el pollo con su marinada y dóralo ligeramente.","Añade canela, cardamomo y clavo. Cocina el pollo a fuego medio hasta que la salsa espese y el pollo esté casi hecho. Mientras tanto, cuece el arroz en agua hirviendo con sal solo hasta que esté al 70 % de cocción y escúrrelo.","Extiende el arroz sobre el pollo. Añade cilantro, menta y la cebolla reservada. Tapa herméticamente y cocina a fuego muy bajo 20–25 minutos, hasta que el pollo alcance 74 °C y el arroz esté tierno.","Apaga el fuego y deja reposar tapado 10 minutos. Separa el arroz con un tenedor sin aplastarlo y sirve caliente."],
"feijoada":["Remoja los frijoles negros secos durante la noche y escúrrelos. Si utilizas cortes de cerdo salados, desálalos previamente y no añadas sal al inicio.","Cuece los frijoles en agua limpia hasta que empiecen a ablandarse. En una sartén amplia, calienta el aceite y dora el cerdo y el chorizo por tandas.","Añade la cebolla y el ajo picados a la sartén y sofríe hasta que se ablanden. Incorpora todo a la olla de frijoles y mezcla con cuidado.","Cocina a fuego bajo hasta que los frijoles estén cremosos y las carnes tiernas, aproximadamente 1–2 horas más según el corte. Añade agua caliente si hace falta.","Aplasta una cucharada de frijoles y devuélvela a la olla para espesar el caldo. Ajusta la sal al final y sirve con arroz."],
"mangú":["Pela los plátanos verdes y córtalos en trozos grandes. Ponlos en agua fría con sal, lleva a hervor y cocina 15–20 minutos hasta que estén muy tiernos.","Reserva parte del agua y escurre. Machaca los plátanos en caliente añadiendo poco a poco agua reservada, la mantequilla y una cucharada de aceite hasta obtener un puré suave.","Si queda demasiado espeso, incorpora más líquido caliente de cucharada en cucharada. No lo batas: machaca para conservar una textura cremosa.","Corta la cebolla en plumas y cocínala a fuego medio-bajo con el resto del aceite hasta ablandarla y dorarla ligeramente. Añade el vinagre al final y deja que se evapore parte del líquido.","Sirve el mangú caliente con la cebolla y su aliño por encima. Debe quedar húmedo y suave, no líquido."]
});
export const expandedCategories=categories.map(name=>({name,emoji:({Españolas:"🇪🇸",Italianas:"🇮🇹",Griegas:"🇬🇷",Europeas:"🇪🇺",Árabes:"🧆",Asiáticas:"🥢",Mexicanas:"🇲🇽",Colombianas:"🇨🇴",Peruanas:"🇵🇪",Latinoamericanas:"🌎",Desayunos:"🍳",Postres:"🍰",Pescados:"🐟",Sopas:"🍲",Vegetarianas:"🥦"})[name]||"🍽️"}));
export const expandedIngredients=allNames.map(name=>({name,emoji:emoji[name]||"🥬"}));

Object.assign(recipeSpecificSteps,{
"gazpacho-andaluz":["Lava los tomates y el pimiento. Pela el pepino y el ajo; trocea todas las hortalizas y corta el pan duro en dados.","Coloca tomate, pepino, pimiento, ajo y pan en la batidora. Añade vinagre de Jerez, sal y parte del agua fría; tritura hasta obtener una mezcla homogénea.","Con la batidora en marcha, incorpora el aceite de oliva poco a poco para emulsionar. Añade el resto del agua hasta lograr la textura fluida que prefieras.","Prueba y ajusta sal y vinagre. Si quieres una textura muy fina, pasa el gazpacho por un colador.","Tapa y refrigera al menos 2 horas. Remueve antes de servir muy frío; los picatostes y las verduras picadas pueden ofrecerse aparte como guarnición."],
"fabada-asturiana":["Pon las fabes en remojo en abundante agua fría durante 10–12 horas. Si el lacón o la panceta están muy salados, déjalos también en remojo aparte y escúrrelos antes de cocinar.","Escurre las fabes y colócalas en una olla amplia con agua fría que las cubra unos dos dedos. Añade el lacón, la panceta, el chorizo, la cebolla, el ajo y el laurel. Lleva lentamente a hervor y retira la espuma de la superficie.","Baja el fuego y cocina muy suavemente, sin remover con cuchara, durante unas 2 horas. Mueve la olla con vaivén y añade pequeñas cantidades de agua fría si las fabes dejan de estar cubiertas. La cocción debe ser tranquila para que no se rompan.","Añade la morcilla y el azafrán infusionado en un poco de agua caliente durante los últimos 15–20 minutos. Continúa la cocción hasta que las fabes estén tiernas y cremosas y las carnes cocidas; evita que la morcilla se deshaga.","Prueba el caldo y añade sal solo si hace falta, porque el compango ya aporta bastante. Deja reposar 20–30 minutos, retira la cebolla, el ajo y el laurel, y sirve las fabes con el compango troceado."],
"patatas-riojana":["Pela las patatas y córtalas chascándolas para liberar almidón. Corta el chorizo en rodajas, el pimiento verde en tiras y pica la cebolla y el ajo. Hidrata el pimiento rojo seco en agua caliente 10 minutos, retira semillas y raspa la pulpa.","Sofríe la cebolla y el pimiento verde con el aceite a fuego medio durante 5 minutos. Añade el ajo y cocina 30 segundos; incorpora el chorizo y deja que suelte parte de su grasa.","Retira la cazuela del fuego. Añade el pimentón y la pulpa del pimiento rojo seco; incorpora la guindilla y remueve unos segundos sin quemar el pimentón. Agrega las patatas chascadas y mezcla.","Cubre apenas con el caldo caliente y añade el laurel. Cocina a hervor suave y parcialmente tapado 20–25 minutos, moviendo la cazuela ocasionalmente, hasta que las patatas estén tiernas y el caldo ligeramente ligado.","Retira el laurel y la guindilla. Ajusta la sal teniendo en cuenta el chorizo y termina con perejil picado antes de servir."],
"pollo-chilindron":["Seca el pollo y sazónalo. Corta los pimientos rojo y verde en tiras, la cebolla en plumas y pica el ajo y el tomate. Corta el jamón serrano en tiras pequeñas.","Dora el pollo por tandas en el aceite a fuego medio-alto. Retíralo; no es necesario cocinarlo por dentro todavía.","En la misma cazuela sofríe la cebolla y ambos pimientos 7–8 minutos. Añade el jamón serrano y cocina 1 minuto; incorpora el ajo 30 segundos y luego el tomate.","Vierte el vino blanco y deja reducir 2–3 minutos. Devuelve el pollo con sus jugos, tapa y cocina a fuego bajo 20–25 minutos, hasta que la salsa esté ligada.","Comprueba que el pollo alcance 74 °C en el centro. Reduce la salsa destapada si está líquida y ajusta la sal."],
"merluza-verde":["Seca la merluza y sazónala ligeramente. Pica ajo y perejil; disuelve la harina en un poco de caldo frío.","Calienta aceite a fuego bajo-medio y cocina el ajo 20–30 segundos sin dorarlo demasiado.","Añade la harina disuelta y remueve un minuto. Vierte el resto del caldo poco a poco hasta formar una salsa ligera; incorpora perejil.","Coloca la merluza en una sola capa y cocina suavemente 3–4 minutos por lado, según grosor, moviendo la sartén con cuidado.","Retira cuando el centro esté opaco y se separe en lascas (63 °C). Si la salsa espesa demasiado, añade una cucharada de caldo."],
"salmorejo":["Lava los tomates, retira el pedúnculo y trocéalos. Pela el ajo y retira el germen si quieres un sabor más suave; corta el pan.","Tritura tomate y ajo con sal y el vinagre de Jerez. Añade el pan y deja reposar 5–10 minutos para que absorba el tomate.","Tritura de nuevo y añade el aceite de oliva en hilo fino hasta emulsionar y lograr una textura espesa. Si queda demasiado denso, añade una cucharada de agua fría.","Prueba, ajusta sal y vinagre y refrigera tapado al menos una hora. Pasa por colador si deseas una textura más fina.","Cuece los huevos hasta que estén firmes, enfría, pela y pica. Corta el jamón serrano en taquitos. Sirve el salmorejo frío con huevo y jamón por encima."],
"lasana-carne":["Pica cebolla y ajo. Sofríelos en aceite de oliva a fuego medio hasta que estén transparentes. Añade la carne molida, deshaz los grumos y cocina hasta que se dore. Incorpora el tomate y reduce 20–25 minutos hasta lograr un ragú espeso.","Para la bechamel, derrite mantequilla, añade harina y cocina 1–2 minutos removiendo. Incorpora leche poco a poco, batiendo para evitar grumos; cocina hasta que cubra el dorso de una cuchara.","Comprueba si las láminas requieren precocción según el paquete. En una fuente alterna ragú, pasta y bechamel; termina con bechamel y queso.","Hornea a 180 °C durante 30–40 minutos, hasta que burbujee y la superficie esté dorada. Si se dora demasiado pronto, cubre flojamente con aluminio.","Deja reposar 15 minutos antes de cortar para que las capas se asienten y no se desarmen."],
"golabki":["Separa las hojas grandes del repollo y escáldalas en agua hirviendo unos minutos, hasta que se doblen sin romperse. Escúrrelas y recorta la parte más gruesa del nervio central.","Cuece el arroz en agua hasta que quede casi hecho; escúrrelo y deja que se enfríe. Sofríe la cebolla picada en aceite de oliva hasta que esté transparente.","Mezcla la carne molida con el arroz, la cebolla, el ajo picado, el huevo, el perejil, sal y pimienta. Reparte el relleno en porciones iguales.","Coloca una porción sobre cada hoja, dobla los laterales y enrolla firmemente. Pon los rollos con la unión hacia abajo en una cazuela, bien ajustados para que no se abran.","Cubre con tomate triturado diluido con agua o caldo. Tapa y cocina a fuego bajo 45–60 minutos, hasta que el repollo esté tierno y el centro de la carne alcance 71 °C. Sirve con la salsa."],
"falafel":["Utiliza garbanzos secos remojados 12–18 horas y bien escurridos; los garbanzos cocidos de lata dejan la mezcla demasiado húmeda.","Tritura garbanzos con cebolla, ajo y perejil en pulsos cortos. Añade la sal y mezcla. La preparación debe quedar granulosa y húmeda, no convertirse en puré.","Refrigera 30 minutos. Forma bolitas o discos pequeños y presiónalos ligeramente para que se cocinen de manera uniforme.","Fríe en aceite a 170–175 °C durante 3–4 minutos, en tandas pequeñas, hasta dorar por fuera y cocinar el centro.","Retira sobre rejilla o papel absorbente y deja que el aceite recupere temperatura entre tandas."],
"hummus":["Escurre y enjuaga los garbanzos cocidos. Reserva un poco del líquido. Pela el ajo y empieza con poca cantidad.","Tritura garbanzos, ajo, limón y sal hasta obtener una pasta gruesa; raspa las paredes del vaso.","Añade aceite y una o dos cucharadas de agua fría o líquido reservado. Tritura hasta que quede cremoso y añade más líquido poco a poco si hace falta.","Prueba y ajusta limón y sal. Si queda granuloso, continúa triturando un minuto más.","Sirve en un cuenco, forma un surco con una cuchara y termina con unas gotas de aceite."]
});

Object.assign(recipeSpecificSteps,{
"manti":["Mezcla la carne molida con la cebolla muy picada, sal y pimienta. No añadas el yogur al relleno: se utilizará como salsa. Reserva la mezcla fría mientras preparas la masa.","Pon la harina en un cuenco, añade el huevo y una pizca de sal. Incorpora agua poco a poco (aproximadamente 125 ml) y amasa 8 minutos hasta lograr una masa firme y lisa. Tapa y deja reposar 20 minutos.","Estira la masa muy fina, de unos 1–2 mm, y córtala en cuadrados de aproximadamente 4 cm. Coloca una pequeña cantidad de relleno en el centro de cada cuadrado; junta las esquinas y pellizca los bordes para formar pequeños paquetitos bien cerrados.","Cuece los manti en tandas en agua hirviendo suavemente con sal durante unos 8–10 minutos, según el tamaño, hasta que la masa esté tierna y el relleno alcance 71 °C. Remueve con cuidado al introducirlos para evitar que se peguen al fondo.","Mezcla el yogur con el ajo muy finamente rallado y una pizca de sal. Escurre los manti y sírvelos calientes con la salsa de yogur por encima."],
"albondigas-tomate":["Mezcla la carne molida con huevo, pan rallado o pan remojado, sal y pimienta. Forma albóndigas del tamaño de una nuez; no las aprietes demasiado.","Calienta una fina capa de aceite en una cazuela a fuego medio. Dora las albóndigas por tandas, girándolas para sellar varios lados. Retíralas: terminarán de cocinarse en la salsa.","En la misma cazuela sofríe cebolla picada 4 minutos. Añade ajo 30 segundos y tomate triturado; cocina 8–10 minutos hasta que la salsa pierda el sabor crudo.","Devuelve las albóndigas y sus jugos a la cazuela. Añade un chorrito de agua si la salsa está muy espesa, tapa parcialmente y cocina a fuego bajo 12–15 minutos. Gira las piezas una vez.","Comprueba que estén cocidas por dentro (71 °C en el centro). Ajusta sal y deja reposar 5 minutos. La salsa debe cubrirlas sin quedar aguada."],
"pollo-guisado-patatas":["Corta el pollo en piezas y sécalas. Pela las patatas y córtalas en trozos medianos; corta la zanahoria en rodajas y pica cebolla, tomate y ajo.","Dora el pollo en una cazuela con una cucharada de aceite a fuego medio-alto. Hazlo por tandas para que tome color y retíralo a un plato.","Baja a fuego medio. Sofríe cebolla y zanahoria 5 minutos; añade ajo 30 segundos y después el tomate. Cocina hasta que el tomate se concentre.","Devuelve el pollo, añade las patatas y cubre hasta la mitad con agua o caldo caliente. Tapa parcialmente y cocina a fuego bajo 25–30 minutos, moviendo la cazuela ocasionalmente.","Comprueba que el pollo alcance 74 °C y que las patatas se atraviesen fácilmente con un tenedor. Ajusta sal; aplasta un trocito de patata en el caldo si quieres espesarlo."],
"judias-patata-huevo":["Lava las judías verdes, retira las puntas y córtalas en trozos. Pela las patatas y córtalas en cubos de tamaño parecido para que se cocinen uniformemente.","Cuece las patatas en agua con sal durante unos 8 minutos. Añade las judías y cocina 8–10 minutos más, hasta que ambas estén tiernas pero no deshechas. Escurre y reserva un poco del agua.","Cuece los huevos aparte durante 9–10 minutos desde que el agua hierva. Enfríalos, pélalos y córtalos por la mitad.","Calienta una cucharada de aceite en una sartén pequeña. Añade ajo laminado y cocina a fuego bajo 30–40 segundos, solo hasta que perfume; no dejes que se oscurezca.","Reparte patata y judías en los platos, vierte el aceite con ajo y acompaña con huevo. Prueba y ajusta sal."],
"pasta-verduras":["Pon agua abundante a hervir, añade sal y cuece la pasta según el paquete hasta que quede al dente. Reserva media taza del agua antes de escurrir.","Mientras tanto, corta calabacín y pimiento en dados pequeños y pica cebolla. Calienta aceite en una sartén amplia a fuego medio.","Sofríe la cebolla 3 minutos. Añade el pimiento y cocina 4 minutos; incorpora el calabacín y saltea 4–5 minutos más, hasta que esté tierno pero conserve la forma.","Añade tomate picado o triturado y cocina 5 minutos para formar una salsa ligera. Sazona con sal y pimienta.","Incorpora la pasta y un poco del agua reservada. Mezcla 1 minuto hasta que la salsa se adhiera y sirve caliente."],
"crema-calabacin":["Lava los calabacines y córtalos en rodajas. Pela la patata y córtala en cubos pequeños; pica la cebolla.","Calienta una cucharada de aceite en una olla a fuego medio. Sofríe la cebolla 4 minutos hasta que esté transparente, sin dorarla demasiado.","Añade calabacín y patata y mezcla durante un minuto. Vierte caldo o agua hasta casi cubrir las verduras; lleva a hervor suave.","Tapa parcialmente y cocina 15–18 minutos, hasta que la patata se deshaga fácilmente al presionarla con un tenedor.","Retira del fuego y tritura hasta obtener una crema lisa. Incorpora leche poco a poco hasta lograr la textura deseada, ajusta sal y calienta suavemente sin hervir fuerte."],
"arroz-cubana":["Lava el arroz si la variedad lo requiere. Ponlo en una olla con agua y sal siguiendo la proporción y el tiempo del paquete; cocina tapado a fuego bajo hasta que esté tierno y deja reposar 5 minutos.","Mientras se cocina el arroz, calienta tomate triturado en una sartén pequeña con una cucharadita de aceite y una pizca de sal. Cocina 8–10 minutos a fuego bajo hasta que espese.","Calienta una sartén con una fina capa de aceite. Fríe los huevos a fuego medio; cuando la clara esté cuajada y los bordes ligeramente dorados, retíralos.","Si prefieres plátano como acompañamiento y lo tienes, dóralo en la misma sartén; es opcional y no forma parte de la preparación básica.","Sirve el arroz caliente con la salsa de tomate y el huevo recién hecho encima. La yema puede quedar líquida si así se desea."],
"tortilla-calabacin":["Lava el calabacín y córtalo en medias lunas finas. Corta la cebolla en plumas delgadas para que se ablande al mismo tiempo.","Calienta una cucharada de aceite en una sartén a fuego medio-bajo. Cocina la cebolla 4 minutos; añade el calabacín y una pizca de sal.","Cocina 8–10 minutos, removiendo de vez en cuando, hasta que el calabacín esté blando y haya evaporado buena parte del agua. Si suelta mucho líquido, escúrrelo antes de mezclarlo con el huevo.","Bate los huevos con sal e incorpora las verduras templadas. Calienta una sartén antiadherente con unas gotas de aceite y vierte la mezcla.","Cuaja a fuego bajo 3–4 minutos, hasta que los bordes estén firmes y el centro casi cuajado. Da la vuelta con un plato y cocina 1–2 minutos más, o hasta el punto deseado."],
"patatas-pobres":["Pela las patatas y córtalas en rodajas de medio centímetro. Corta la cebolla en plumas y el pimiento en tiras; lamina el ajo.","Calienta 3 cucharadas de aceite en una sartén amplia a fuego medio-bajo. Añade patatas, cebolla y pimiento con una pizca de sal; mezcla para que se impregnen.","Tapa y cocina 18–22 minutos, removiendo con cuidado cada pocos minutos. La idea es que se ablanden lentamente en el aceite, no que se frían a fuego fuerte.","Añade el ajo durante los últimos 2 minutos. Cuando las patatas se rompan fácilmente con el borde de una espátula y estén tiernas, retira el exceso de aceite.","Prueba y ajusta sal. Sirve caliente como plato sencillo o acompañamiento; no deben quedar crujientes como patatas fritas."],
"sopa-pollo-casera":["Pon el pollo en una olla con agua fría, cebolla y ajo. Lleva a hervor suave y retira la espuma que aparezca para obtener un caldo más limpio.","Añade zanahoria y patata cortadas en cubos. Mantén un hervor suave, con la olla parcialmente tapada, durante 20–25 minutos.","Comprueba que el pollo alcance 74 °C en la parte más gruesa. Retíralo, separa la carne de los huesos si los tiene y córtala o desmenúzala.","Devuelve la carne a la olla y añade caldo si hace falta. Cocina 3–5 minutos más para integrar sabores y comprueba que las verduras estén tiernas.","Ajusta sal y sirve caliente. Si se forma grasa en la superficie, retira una parte con una cuchara antes de servir."],
"arroz-verduras-casero":["Pica cebolla y tomate; corta zanahoria y pimiento en cubitos. Si los guisantes son congelados, no hace falta descongelarlos antes.","Calienta una cucharada de aceite en una cazuela. Sofríe cebolla y zanahoria 4 minutos; añade pimiento y cocina 2 minutos más. Incorpora tomate y reduce 4–5 minutos.","Añade el arroz y remueve un minuto para impregnarlo con el sofrito. Vierte caldo o agua caliente en la proporción indicada para la variedad de arroz y ajusta sal.","Incorpora los guisantes, lleva a hervor suave y cocina tapado a fuego bajo según el tiempo del paquete. No remuevas continuamente para evitar que el arroz se vuelva pastoso.","Cuando el líquido se haya absorbido y el arroz esté tierno, apaga y deja reposar tapado 5 minutos. Separa los granos con un tenedor y sirve."]
});

Object.assign(recipeSpecificSteps,{
"lentejas-caseras-verduras":["Enjuaga las lentejas y retira cualquier piedrita. Pica cebolla, ajo y tomate; corta zanahoria y patata en cubos pequeños para que se cocinen de manera uniforme.","Calienta una cucharada de aceite en una olla. Sofríe la cebolla 3–4 minutos, añade ajo 30 segundos y luego el tomate. Cocina 4 minutos hasta que se ablande.","Agrega zanahoria y lentejas y cubre con agua o caldo unos 3 cm por encima. Lleva a hervor, baja el fuego y cocina parcialmente tapado 15 minutos.","Añade la patata y continúa 15–20 minutos, hasta que lentejas y patata estén tiernas. Remueve ocasionalmente y añade agua caliente si se espesa demasiado.","Ajusta sal al final. Para espesar, aplasta unos trozos de patata y mézclalos con el caldo. Deja reposar 5 minutos."],
"pollo-sudado-colombiano":["Corta el pollo en presas y sécalas. Pica tomate, cebolla y ajo; pela las patatas y córtalas en trozos grandes. Corta la zanahoria en rodajas.","Sazona el pollo. En una olla, calienta una cucharada de aceite a fuego medio-alto y dora las piezas por ambos lados durante 3–4 minutos por lado. Retíralas.","En la misma olla sofríe cebolla 3 minutos. Añade ajo y tomate y cocina 5–7 minutos hasta obtener un hogao jugoso. Si se pega, agrega una cucharada de agua.","Devuelve el pollo a la olla, incorpora zanahoria y patatas y añade agua o caldo hasta cubrir aproximadamente la mitad de los ingredientes. Tapa y cocina a fuego bajo 25–30 minutos.","Comprueba que el pollo alcance 74 °C en la parte más gruesa y que la patata esté tierna. Ajusta sal y deja reposar unos minutos antes de servir."],
"carne-molida-papas":["Pela las patatas y córtalas en cubos pequeños. Pica cebolla, ajo y tomate. Separa la carne molida con un tenedor para que no entre en la sartén en un bloque.","Calienta una cucharada de aceite en una sartén profunda a fuego medio. Sofríe cebolla 3 minutos, añade ajo 30 segundos y luego la carne. Cocina 5–7 minutos, rompiendo los grumos, hasta que pierda el color rosado.","Añade el tomate y cocina 4 minutos hasta que suelte jugo. Incorpora las patatas, sal y pimienta; mezcla para cubrirlas con el sofrito.","Agrega medio vaso de agua, tapa y cocina a fuego bajo 12–15 minutos. Remueve a mitad de cocción y añade un poco más de agua si el fondo se seca.","Destapa y cocina 2–3 minutos para reducir el líquido. Comprueba que las patatas estén tiernas y la carne completamente cocida. Ajusta sal y sirve."],
"huevos-pericos":["Pica finamente la cebolla larga y corta los tomates en cubos pequeños. Bate los huevos en un cuenco con sal, solo hasta unir claras y yemas.","Calienta el aceite de oliva en una sartén antiadherente a fuego medio. Añade el tomate y la cebolla larga y cocina unos 5 minutos, removiendo de vez en cuando, hasta que se ablanden.","Vierte los huevos batidos sobre el sofrito. Deja que empiecen a cuajar unos segundos sin moverlos.","Remueve suavemente con una espátula para mezclar el huevo con el tomate y la cebolla. Cocina alrededor de 2 minutos, o hasta alcanzar el punto que prefieras.","Retira del fuego y sirve enseguida. La arepa o el pan tostado son acompañamientos opcionales, no ingredientes necesarios para preparar los huevos."],
"kotlet-mielony":["Pon el pan en remojo con un poco de agua durante 2 minutos y escúrrelo bien. Pica la cebolla muy fina; si prefieres un sabor suave, sofríela 3 minutos y deja que se enfríe.","Mezcla la carne molida con el huevo, el pan escurrido, la cebolla, sal y pimienta. Integra sin amasar en exceso para que los filetes no queden duros.","Divide en porciones y forma óvalos ligeramente aplanados. Pásalos por una capa fina de harina y sacude el exceso.","Calienta una fina capa de aceite en una sartén a fuego medio. Dora los filetes 3–4 minutos por lado. Baja el fuego, tapa y cocina otros 4–6 minutos, según el grosor.","Comprueba que el centro alcance 71 °C. Retira y deja reposar 2 minutos. Deben quedar dorados por fuera y completamente cocidos por dentro."],
"sopa-tomate-arroz":["Pica cebolla y ajo. Ralla los tomates o tritúralos; si usas tomate triturado preparado, revisa la sal antes de sazonar.","Calienta una cucharada de aceite en una olla a fuego medio. Sofríe la cebolla 4 minutos, añade el ajo 30 segundos y luego el tomate. Cocina 6–8 minutos hasta que pierda el sabor a crudo.","Vierte el caldo y lleva a hervor suave. Añade el arroz y cocina a fuego bajo durante el tiempo indicado en el paquete, normalmente 12–18 minutos.","Remueve de vez en cuando para evitar que el arroz se pegue. Si la sopa queda demasiado espesa, añade un poco de caldo o agua caliente; el arroz seguirá absorbiendo líquido al reposar.","Comprueba que el arroz esté tierno, ajusta sal y sirve caliente. Si preparas la sopa con antelación, añade caldo al recalentar porque el arroz seguirá absorbiendo líquido."]
});

recipeSpecificSteps["gallo-pinto"]=[
 "Si utilizas arroz recién hecho, extiéndelo en una bandeja para que pierda vapor y se seque un poco; el arroz frío del día anterior funciona especialmente bien. Escurre los frijoles cocidos y reserva unas cucharadas de su caldo. Pica finamente la cebolla y el pimiento.",
 "Calienta una sartén amplia a fuego medio con un poco de aceite. Sofríe la cebolla y el pimiento durante 4–5 minutos, removiendo, hasta que estén tiernos pero aún mantengan su forma.",
 "Añade los frijoles cocidos y mezcla con las verduras durante 2 minutos. Incorpora el arroz frío en varias tandas y separa los granos con una espátula para que se mezclen sin formar bloques.",
 "Agrega 2–3 cucharadas del caldo de los frijoles para dar color y humedad; no debe quedar caldoso. Saltea 3–5 minutos, removiendo, hasta que todo esté bien caliente. Prueba y ajusta la sal. Sirve caliente."
];
recipeSpecificSteps["miso-soup"]=[
 "Corta el tofu en cubos pequeños y la cebolleta en rodajas finas. Lava la espinaca y retira los tallos duros. Disuelve la pasta de miso en un cuenco con un poco de dashi caliente, sin añadirla todavía a la olla.",
 "Calienta el caldo en una olla a fuego medio. Cuando esté caliente, añade la cebolla y cocina suavemente 3–4 minutos, hasta que se ablande. Evita un hervor fuerte.",
 "Incorpora el tofu y cocina 2 minutos para calentarlo. Añade la espinaca y remueve solo hasta que se marchite, aproximadamente 30–60 segundos.",
 "Apaga el fuego. Incorpora la mezcla de miso disuelto y remueve hasta integrarla. No hiervas la sopa después de añadir el miso, para conservar su aroma. Prueba antes de agregar sal, porque el miso ya es salado, y sirve inmediatamente."
];


Object.assign(recipeSpecificSteps,{
"empanada-gallega":["Mezcla la harina con la levadura seca y la sal. Añade el agua tibia y el aceite de oliva poco a poco; amasa 8–10 minutos hasta obtener una masa lisa y elástica. Tapa y deja fermentar 45–60 minutos, hasta que aumente de volumen.","Pocha la cebolla y el pimiento picados en una sartén con un poco de aceite. Añade el pollo cortado en dados pequeños y cocina, removiendo, hasta que alcance 74 °C en el centro. Incorpora el tomate y cocina hasta que el relleno pierda el exceso de líquido.","Deja enfriar completamente el relleno para que no humedezca la masa. Cuece los huevos, enfría, pela y córtalos en rodajas o trozos; incorpóralos al relleno frío.","Divide la masa en dos partes. Estira una base, colócala en una bandeja y distribuye el relleno dejando un borde libre. Cubre con la segunda lámina de masa.","Sella los bordes, haz un pequeño orificio central para que salga el vapor y pinta con huevo batido. Hornea a 190 °C durante 30–40 minutos, hasta que la superficie esté dorada."],
"pollo-parmesana":[
"Precalienta el horno a 200 °C. Corta la pechuga de pollo en dos filetes de grosor uniforme, sécalos y sazónalos con sal. Prepara tres platos: uno con harina, otro con el huevo batido y otro con pan rallado.",
"Pasa cada filete primero por harina, sacude el exceso, después por huevo y finalmente por pan rallado, presionando suavemente para que quede cubierto. Dora en una sartén con el aceite caliente, unos 2 minutos por lado; terminará de cocinarse en el horno.",
"Coloca los filetes en una fuente. Reparte el tomate triturado por encima y cubre con el queso. Hornea a 200 °C durante 12–18 minutos, hasta que la parte más gruesa del pollo alcance 74 °C y el queso esté fundido.",
"Deja reposar 3 minutos y sirve caliente, acompañado de la salsa que haya quedado en la fuente."
],
"souvlaki-pollo":["Corta el pollo en cubos de unos 3 cm. Mezcla el aceite de oliva, el ajo picado, el orégano, la miel, la ralladura de limón, sal y pimienta. Incorpora el pollo, tapa y marina en refrigeración al menos 30 minutos; si puedes, 4 horas.","Ensarta el pollo en brochetas dejando un pequeño espacio entre las piezas. Desecha la marinada que haya estado en contacto con el pollo crudo o hiérvela aparte antes de usarla como salsa.","Calienta una plancha o parrilla a fuego medio-alto y engrásala ligeramente. Cocina las brochetas girándolas para dorar todos los lados.","Comprueba que el centro de las piezas alcance 74 °C; el tiempo dependerá del tamaño de los cubos y del calor de la parrilla.","Deja reposar 2 minutos y sirve con gajos de limón."],
"goulash":["Corta la carne de res en cubos de unos 3 cm. Pica la cebolla y el ajo; corta la zanahoria, la chirivía, el pimiento y la patata en trozos. Prepara el tomate, el apio y el laurel.","Calienta el aceite en una olla y sofríe la cebolla a fuego bajo hasta que esté dorada. Retira la olla del fuego, añade el pimentón dulce y remueve para que no se queme.","Incorpora la carne, el ajo, el comino, sal y pimienta. Añade agua hasta cubrir la carne, lleva a hervor y cocina tapado a fuego bajo hasta que empiece a ablandarse, aproximadamente 60–75 minutos.","Añade zanahoria, chirivía, pimiento, tomate, apio, laurel y patata. Vierte más agua caliente hasta conseguir una sopa espesa pero fluida.","Cocina a fuego suave 25–35 minutos, hasta que las verduras estén tiernas y la carne se pueda cortar fácilmente. Retira el laurel, ajusta la sal y sirve caliente."],
"quiche-verduras":[
"Precalienta el horno a 180 °C. Mezcla la harina con mantequilla fría en cubos y una pizca de sal hasta obtener migas; añade agua fría poco a poco hasta unir. Estira la masa y forra un molde, pincha la base y refrigera 15 minutos.",
"Hornea la base cubierta con papel y peso durante 12 minutos; retira el peso y hornea 5 minutos más. Mientras tanto, sofríe cebolla y espinaca hasta que pierdan humedad y deja enfriar.",
"Bate los huevos con la leche, incorpora el queso rallado y las verduras salteadas. Vierte sobre la base precocida sin llenarla hasta el borde.",
"Hornea 30–35 minutos, hasta que el centro esté cuajado y la superficie dorada. Reposa 10 minutos antes de cortar para que el relleno se asiente."
],
"fish-pie":["Pela las patatas, córtalas en trozos y cuécelas en agua con sal 15–20 minutos, hasta que estén tiernas. Escurre y machaca con una parte de la mantequilla y la leche hasta obtener un puré suave.","Calienta el resto de la leche con el laurel y una pizca de pimienta. Añade el pescado en trozos y cocina suavemente unos minutos, solo hasta que empiece a opacarse. Retira el pescado con cuidado y reserva la leche; desecha el laurel.","Derrite la mantequilla restante en una cazuela, incorpora la harina y cocina un minuto. Añade poco a poco la leche reservada y el caldo de pescado, batiendo hasta obtener una salsa cremosa. Incorpora los guisantes y el perejil.","Distribuye el pescado en una fuente para horno, vierte la salsa por encima y cubre con el puré de patata. Marca la superficie con un tenedor para que se dore.","Hornea a 200 °C durante 25–30 minutos, hasta que la superficie esté dorada y la salsa burbujee en los bordes. Deja reposar 5 minutos antes de servir."],
"manti":[
"Mezcla la harina con agua tibia, una pizca de sal y un poco de huevo si la masa lo necesita. Amasa 8 minutos, tapa y deja reposar 20 minutos. Mezcla la carne molida con cebolla muy picada, sal y pimienta.",
"Estira la masa muy fina y corta cuadrados pequeños. Coloca una pequeña porción de carne en el centro de cada uno; junta las esquinas y pellizca los bordes para sellar bien.",
"Coloca los manti en una vaporera aceitada, sin amontonarlos, y cocina al vapor 20–25 minutos, hasta que la carne alcance 71 °C en el centro. También pueden hervirse suavemente en agua, por tandas.",
"Mezcla el yogur con ajo machacado y una pizca de sal. Sirve los manti calientes cubiertos con el yogur; evita que el yogur hierva para que no se corte."
],
"shakshuka-verde":["Lava y escurre la espinaca. Corta el calabacín en medias lunas, el pimiento en dados y la cebolleta en rodajas. Pica el ajo y el chile verde; desgrana o mide los guisantes.","Calienta el aceite en una sartén amplia. Añade calabacín, pimiento, cebolleta y guisantes y cocina 5–6 minutos hasta que empiecen a ablandarse.","Incorpora ajo y chile y cocina 30 segundos. Añade la espinaca por tandas y remueve hasta que se marchite. Sazona con sal, pimienta, comino y una pizca de nuez moscada.","Distribuye las verduras y forma cuatro huecos. Casca un huevo en cada uno, tapa y cocina a fuego bajo hasta que las claras estén cuajadas. Para una cocción más segura, deja que también las yemas se afirmen.","Retira del fuego. Añade crema fresca, queso feta desmenuzado y un poco de ralladura o zumo de lima. Sirve enseguida."],
"couscous":["Pica la cebolla. Pela y corta en cubos las zanahorias y las chirivías; corta el calabacín en trozos. Escurre los garbanzos cocidos. Ralla la piel de la naranja y exprime su zumo.","Calienta el aceite en una olla y sofríe la cebolla unos 5 minutos. Añade zanahoria y chirivía y cocina otros 5 minutos, removiendo para que no se peguen.","Incorpora el calabacín, los garbanzos, el tomate triturado y el concentrado de tomate. Añade cúrcuma, jengibre, canela, pimienta y el zumo y la ralladura de naranja.","Vierte el caldo caliente, tapa y cocina a fuego suave 15–20 minutos, hasta que las verduras estén tiernas pero no deshechas. Añade el cilantro picado al final y ajusta la sal.","Pon el cuscús en un cuenco. Vierte encima el volumen de agua o caldo hirviendo indicado en el paquete, tapa 5 minutos y separa los granos con un tenedor. Sirve con las verduras y parte del caldo."],
"naan":[
"Disuelve la levadura seca en la leche tibia y deja reposar 5–10 minutos. Coloca la harina y la sal en un cuenco; añade el yogur, el aceite y la mezcla de leche con levadura.",
"Amasa 8–10 minutos hasta obtener una masa lisa, suave y ligeramente pegajosa. Tapa y deja fermentar en un lugar templado 60–75 minutos, hasta que aumente claramente de volumen.",
"Desgasifica suavemente y divide en 6 porciones. Forma bolas, cúbrelas y deja reposar 10 minutos. Estira cada una en un óvalo de unos 3–4 mm de grosor sobre una superficie ligeramente enharinada.",
"Calienta una sartén pesada a fuego alto, sin aceite. Cocina cada naan 1–2 minutos por el primer lado, hasta que aparezcan burbujas; dale la vuelta y cocina 1 minuto más, hasta que tenga manchas tostadas y el centro esté hecho.",
"Mantén los panes cubiertos con un paño limpio mientras cocinas el resto para que no se resequen. Sirve calientes."
],
"fried-rice":[
"Utiliza arroz cocido y frío, preferiblemente del día anterior; separa los granos con un tenedor. Corta la zanahoria y la cebolla en cubos pequeños y descongela los guisantes si son congelados.",
"Calienta un wok o sartén amplia a fuego alto con un poco de aceite. Añade los huevos batidos y remueve hasta que estén cuajados; retíralos a un plato limpio.",
"Saltea la cebolla y la zanahoria 2–3 minutos. Añade los guisantes y cocina hasta que estén calientes. Incorpora el arroz frío y saltea, separando los grumos, hasta que esté muy caliente.",
"Devuelve el huevo a la sartén, mezcla y ajusta sal. Sirve enseguida; no uses arroz cocido que haya permanecido a temperatura ambiente durante horas."
],
"dumplings":[
"Pica muy fino el cerdo, el repollo, la cebolla y el ajo. Mezcla el relleno con sal y pimienta hasta que quede uniforme. Mantén el relleno refrigerado mientras preparas las obleas.",
"Mezcla la harina con agua tibia y una pizca de sal; amasa hasta formar una masa lisa y deja reposar 20 minutos. Estira fina y corta círculos, o utiliza obleas preparadas.",
"Pon una cucharadita de relleno en cada círculo. Humedece el borde, pliega y presiona firmemente para sellar. No llenes demasiado para evitar que se abran.",
"Coloca los dumplings en una sartén con un poco de aceite y dóralos por la base. Añade agua hasta cubrir apenas el fondo, tapa y cocina al vapor 6–8 minutos, hasta que el cerdo alcance 71 °C. Destapa y deja evaporar el agua."
],
"teriyaki":[
"Corta el pollo en tiras o cubos uniformes y seca la superficie. Prepara una salsa mezclando salsa de soja, ajo picado, un poco de agua y limón; si no hay azúcar en la lista, no añadas una cantidad obligatoria.",
"Calienta una sartén a fuego medio-alto con una cucharadita de aceite. Dora el pollo en una sola capa por ambos lados; trabaja en tandas si es necesario.",
"Vierte la mezcla de soja y ajo. Baja a fuego medio y cocina, volteando el pollo, hasta que alcance 74 °C en el centro y la salsa se reduzca ligeramente y lo cubra.",
"Sirve el pollo con arroz cocido. Añade unas gotas de limón al final si deseas más acidez y utiliza la salsa de la sartén como acompañamiento."
],
"bibimbap":[
"Prepara el arroz y mantenlo caliente. Corta la zanahoria y los champiñones en tiras; lava la espinaca y escúrrela bien.",
"Saltea por separado la zanahoria y los champiñones en una sartén con unas gotas de aceite hasta que estén tiernos. Cocina la espinaca brevemente y escúrrela para que no moje el cuenco.",
"Fríe los huevos en una sartén limpia hasta que las claras estén cuajadas. Si prefieres una cocción completa, tapa la sartén unos segundos para cuajar también la yema.",
"Reparte el arroz en cuencos y coloca encima, en secciones, zanahoria, espinaca y champiñones. Corona con el huevo y sirve caliente; mezcla justo antes de comer."
],
"kimchi-pancake":["Pica el kimchi bien fermentado en trozos pequeños y reserva un poco de su salmuera. Corta la cebolleta en rodajas diagonales.","Mezcla la harina de trigo y la harina de arroz. Añade kimchi, salmuera, cebolleta, azúcar y huevo batido; incorpora agua fría hasta obtener una masa fluida con trozos de kimchi bien repartidos.","Calienta una sartén antiadherente con una parte del aceite vegetal. Vierte la mitad de la masa y extiéndela en una capa fina para formar una tortita grande.","Cocina a fuego medio hasta que la base esté dorada y crujiente, unos 3–5 minutos. Añade un poco más de aceite por los bordes, voltea con cuidado y cocina el otro lado hasta que también quede crujiente. Repite con el resto de la masa.","Mezcla salsa de soja, vinagre de arroz, aceite de sésamo y semillas de sésamo para preparar una salsa de acompañamiento. Corta las tortitas en porciones y sirve inmediatamente."],
"pho":["Parte la cebolla por la mitad y corta el jengibre a lo largo. Tuéstalos en una sartén seca hasta que presenten zonas oscuras. Tuesta también el anís estrellado y la canela durante 30–60 segundos para liberar su aroma.","Coloca el pollo en una olla con el caldo, la cebolla, el jengibre y las especias. Lleva a hervor suave, retira la espuma y cocina parcialmente tapado hasta que el pollo esté hecho y alcance 74 °C en la parte más gruesa.","Retira el pollo, cuela el caldo y vuelve a ponerlo a fuego bajo. Desmenuza la carne y sazona el caldo con salsa de pescado y sal. Mantén caliente sin reducirlo en exceso.","Prepara los fideos de arroz según las instrucciones del paquete; escúrrelos y reparte en cuatro cuencos. Coloca encima el pollo desmenuzado y los brotes de soja.","Vierte el caldo muy caliente sobre cada cuenco. Termina con cilantro y lima; sirve inmediatamente."],
"spring-rolls":[
"Cocina el pollo en agua o a la plancha hasta que alcance 74 °C en el centro. Déjalo enfriar y córtalo en tiras finas. Corta la zanahoria y el pepino en bastones y lava y seca la lechuga.",
"Hidrata una hoja de papel de arroz en agua tibia unos segundos, hasta que esté flexible. Colócala sobre una superficie limpia ligeramente húmeda.",
"Pon una hoja de lechuga, pollo, zanahoria y pepino en el tercio inferior. Dobla los laterales hacia dentro y enrolla firmemente sin romper el papel. Repite con el resto.",
"Sirve los rollitos frescos inmediatamente o mantenlos cubiertos con un paño húmedo en refrigeración por poco tiempo. No los dejes a temperatura ambiente."
],
"tacos-pollo":[
"Corta el pollo en tiras finas y sazona con sal y pimienta. Pica el tomate y la cebolla; corta el limón en gajos. Si el maíz está en mazorcas, desgrana o cocina los granos.",
"Calienta una sartén con un poco de aceite y cocina el pollo por tandas hasta que alcance 74 °C en el centro. Retira a un plato limpio y deja reposar 2 minutos.",
"Calienta las tortillas de maíz en una sartén seca unos 20–30 segundos por lado, manteniéndolas envueltas en un paño para que sigan flexibles.",
"Rellena las tortillas con pollo, tomate, cebolla y maíz. Termina con zumo de limón y sirve enseguida."
],
"chilaquiles":["Corta las tortillas de maíz en triángulos y fríelos por tandas en aceite vegetal caliente hasta que estén dorados y crujientes. Escurre sobre papel absorbente. También puedes usar totopos ya preparados.","Para la salsa, hierve los tomates y los chiles guajillo limpios en agua hasta que estén tiernos. Escúrrelos reservando un poco del agua de cocción y tritúralos con ajo y un cuarto de cebolla hasta obtener una salsa lisa.","Calienta una cucharada de aceite en una cazuela, vierte la salsa colada y añade el epazote y sal. Cocina a hervor suave unos 5 minutos para que espese y pierda el sabor a crudo.","Fríe los huevos en una sartén aparte. Coloca los totopos en platos y báñalos con la salsa caliente justo antes de servir, para que conserven parte de su textura.","Termina con crema ácida, queso fresco desmoronado y cebolla fileteada. Sirve un huevo frito por porción y ofrece los frijoles negros refritos como acompañamiento."],
"pico-gallo":[
"Lava y seca los tomates. Retira el exceso de semillas si tienen mucho líquido y córtalos en cubos pequeños.",
"Pica la cebolla muy fina y el perejil. Exprime el limón y reserva el zumo.",
"Mezcla tomate, cebolla y perejil en un cuenco. Añade zumo de limón, sal y pimienta y remueve.",
"Deja reposar 5–10 minutos en refrigeración para integrar los sabores. Sirve fresco y escurrido si ha soltado demasiado líquido."
],
"arepa-rellena":["Coloca la harina de maíz precocida en un cuenco y añade la sal. Incorpora el agua poco a poco mientras mezclas con la mano hasta formar una masa suave, húmeda y sin grietas. Deja reposar 5 minutos.","Divide la masa en porciones iguales y forma bolas. Aplana cada una en un disco de aproximadamente 1,5 cm de grosor. Abre con cuidado un bolsillo o corta por la mitad después de cocinar, según el tipo de arepa que prefieras.","Calienta una plancha o sartén a fuego medio-bajo y engrasa ligeramente con mantequilla. Cocina las arepas 5–7 minutos por lado, hasta que se forme una corteza dorada y estén cocidas por dentro.","Abre las arepas aún calientes y rellena con queso blanco rallado o en láminas. Si el queso no se funde con el calor residual, vuelve a ponerlas en la sartén tapadas 1–2 minutos.","Deja reposar un minuto y sirve calientes. No uses harina de trigo: la arepa se prepara con harina de maíz precocida."],
"pabellon":["Si usas caraotas secas, remójalas durante la noche y cuécelas en agua hasta que estén tiernas; reserva parte del caldo. Cocina el arroz por separado hasta que quede suelto.","Para la carne mechada, cuece la carne en agua o caldo con parte de la cebolla hasta que esté muy tierna. Retírala, reserva una taza del caldo y desmenúzala en hebras finas.","Pica el resto de la cebolla, el pimiento rojo y el ajo. Sofríelos en aceite vegetal; añade la carne desmechada, el tomate triturado, comino, orégano, salsa inglesa y un poco del caldo reservado. Cocina hasta que quede jugosa pero no aguada.","Calienta las caraotas con su caldo y ajusta la sal. Pela los plátanos maduros, córtalos en tajadas largas y fríelos en aceite hasta que estén dorados por ambos lados.","Sirve en una bandeja o plato amplio el arroz blanco, las caraotas negras, la carne mechada y las tajadas de plátano, manteniendo cada preparación separada."],
"hallacas":[
"Prepara el guiso con pollo y cerdo cortados pequeños, tomate, cebolla y ajo picados. Cocina las carnes completamente en el sofrito y deja enfriar el relleno antes de montar.",
"Mezcla la harina de maíz precocida con agua tibia, sal y un poco de aceite hasta obtener una masa flexible. Amasa hasta que no tenga grietas y divide en porciones.",
"Extiende cada porción sobre una hoja de plátano limpia y aceitada. Coloca el guiso en el centro, dobla la hoja formando un paquete y ata con hilo de cocina.",
"Hierve las hallacas en abundante agua durante 45–60 minutos, según el tamaño. Comprueba que el centro esté muy caliente y las carnes completamente cocidas; deja escurrir antes de abrir."
],
"asado-empanadas":[
"Prepara el relleno: sofríe cebolla picada en aceite hasta que esté transparente. Añade la carne molida, sal y pimienta y cocina hasta que esté completamente hecha. Deja enfriar y mezcla con huevo duro picado si así lo indica la cantidad de huevos de la receta.",
"Mezcla la harina con agua, una pizca de sal y aceite o grasa hasta formar una masa lisa. Amasa brevemente, tapa y deja reposar 20 minutos.",
"Estira la masa y corta discos. Coloca una cucharada de relleno frío en cada uno, humedece el borde, dobla y sella con repulgue o presionando con un tenedor.",
"Hornea a 200 °C durante 18–25 minutos, hasta que estén doradas. Deja reposar unos minutos antes de servir para que el relleno no queme."
],
"jerk-chicken":[
"Seca el pollo y haz pequeños cortes superficiales para que el aliño se adhiera. Pica el ajo y la cebolla; mezcla con zumo de limón, sal y pimienta. Frota el pollo por todas partes y refrigera al menos 30 minutos.",
"Precalienta el horno a 200 °C. Coloca el pollo en una fuente, con la piel hacia arriba si la tiene, y añade la cebolla y el ajo del marinado alrededor. Desecha el líquido que haya tocado pollo crudo o hiérvelo completamente antes de usarlo como salsa.",
"Hornea, dando la vuelta si son piezas sin piel, hasta que el centro alcance 74 °C. El tiempo depende del tamaño de las piezas; las piezas con hueso pueden necesitar 35–45 minutos.",
"Deja reposar 5 minutos y sirve con los jugos de cocción. Ajusta el limón al final si deseas más frescura."
],
"pancakes":[
"Mezcla la harina, el polvo de hornear y la sal en un cuenco. En otro bate la leche con los huevos y la mantequilla derretida ya tibia.",
"Vierte los líquidos sobre los ingredientes secos y mezcla solo hasta integrar; no batas en exceso. Deja reposar 5 minutos. La masa debe quedar espesa y caer lentamente de la cuchara.",
"Calienta una sartén antiadherente a fuego medio-bajo y engrasa ligeramente. Vierte pequeñas porciones de masa y cocina hasta que aparezcan burbujas en la superficie y los bordes comiencen a fijarse.",
"Voltea y cocina 1–2 minutos más, hasta que el centro esté hecho y ambos lados dorados. Repite con el resto de la masa y sirve calientes."
],
"chili":[
"Pica la cebolla y el ajo. Calienta una olla con un poco de aceite y sofríe la cebolla 4 minutos; añade el ajo y cocina 30 segundos.",
"Incorpora la carne molida y cocina, separándola con una cuchara, hasta que esté dorada y completamente hecha. Añade el tomate y mezcla.",
"Agrega los frijoles cocidos escurridos y un poco de agua. Cocina destapado a fuego bajo 20–25 minutos, removiendo para que no se pegue y hasta que espese.",
"Prueba y ajusta sal y pimienta. Sirve caliente; si queda demasiado espeso, añade un poco de agua y cocina unos minutos más."
],
"banana-bread":[
"Precalienta el horno a 175 °C y engrasa un molde de pan. Machaca los plátanos maduros con un tenedor hasta obtener un puré; derrite la mantequilla y deja que se temple.",
"Bate los huevos con la leche y la mantequilla. Incorpora el plátano machacado. Añade la harina tamizada y mezcla solo hasta que desaparezca la harina seca; no batas en exceso.",
"Vierte la masa en el molde y alisa la superficie. Hornea 45–55 minutos, hasta que al insertar un palillo en el centro salga sin masa cruda.",
"Deja reposar 10 minutos en el molde, desmolda y enfría sobre una rejilla antes de cortar."
],
"salmon-horno":[
"Precalienta el horno a 200 °C. Corta la patata y la zanahoria en rodajas finas o bastones pequeños para que se cocinen en un tiempo parecido. Seca los filetes de salmón.",
"Mezcla las verduras con aceite, sal y pimienta y extiéndelas en una bandeja. Hornea 15–20 minutos, hasta que empiecen a ablandarse.",
"Coloca el salmón sobre las verduras, añade limón y hornea 10–14 minutos según el grosor, hasta que el pescado esté opaco y se separe en lascas. Evita sobrecocerlo.",
"Sirve el salmón con las verduras asadas y unas gotas de limón. Mantén refrigerado el pescado hasta el momento de cocinar."
],
"sopa-calabaza":[
"Pela la calabaza y retira semillas y fibras. Córtala en cubos; pica la cebolla y el ajo.",
"Sofríe la cebolla en una olla con aceite 4 minutos. Añade el ajo 30 segundos e incorpora la calabaza; remueve 2 minutos.",
"Cubre con agua o caldo y cocina a hervor suave 18–22 minutos, hasta que la calabaza esté muy tierna. Tritura con cuidado hasta obtener una crema lisa.",
"Añade la leche poco a poco, calienta a fuego bajo sin hervir con fuerza y ajusta sal y pimienta. Sirve caliente."
],
"ensalada-quinoa":[
"Enjuaga la quinoa bajo el grifo y cuécela en agua siguiendo la proporción del paquete, normalmente dos partes de agua por una de quinoa, hasta que se abra el germen. Escurre si queda líquido y deja enfriar.",
"Lava y corta el tomate y el pepino en cubos. Corta el aguacate justo antes de mezclar para que no se oxide.",
"Mezcla la quinoa fría con tomate, pepino y aguacate. Aliña con zumo de limón, aceite de oliva, sal y pimienta.",
"Refrigera 10 minutos para servir fresca. Remueve suavemente antes de llevar a la mesa."
],
"brownies":[
"Precalienta el horno a 175 °C y forra un molde cuadrado con papel de horno. Derrite la mantequilla y el chocolate juntos a fuego muy bajo o en intervalos cortos; deja templar.",
"Bate los huevos con el azúcar hasta integrar, sin necesidad de montar mucho. Incorpora la mezcla de chocolate y mantequilla.",
"Añade la harina tamizada y mezcla solo hasta que no queden restos secos. Vierte en el molde y alisa la superficie.",
"Hornea 20–28 minutos: los bordes deben estar firmes y el centro ligeramente húmedo, pero sin masa líquida. Deja enfriar completamente antes de cortar."
]
});


Object.assign(recipeSpecificSteps,{
"schnitzel":["Coloca los filetes de pollo entre dos hojas de papel de cocina y aplánalos hasta un grosor uniforme de aproximadamente 1 cm. Sazona ambos lados con sal y pimienta.","Prepara tres platos: harina, huevos batidos y pan rallado. Pasa cada filete primero por harina, sacude el exceso, después por huevo y finalmente por pan rallado, cubriendo toda la superficie.","Calienta en una sartén amplia una mezcla de aceite y mantequilla suficiente para cubrir generosamente el fondo. Cuando esté caliente, coloca los filetes sin amontonarlos.","Fríe 3–4 minutos por lado, regulando el fuego para que el empanado quede dorado sin quemarse. Comprueba que el centro del pollo alcance 74 °C.","Escurre sobre papel o rejilla y sirve enseguida con gajos de limón. El pan rallado y el huevo son parte esencial del empanado, no ingredientes opcionales."],
"milanesa":[
"Seca las pechugas y aplánalas entre dos hojas de papel hasta un grosor uniforme. Sazona con sal, pimienta y unas gotas de limón.",
"Prepara tres platos: harina, huevos batidos y pan rallado. Pasa cada filete por harina, luego huevo y finalmente pan rallado, presionando para que quede bien cubierto.",
"Calienta una capa de aceite en una sartén a fuego medio. Fríe las milanesas por tandas 3–4 minutos por lado, hasta que el rebozado esté dorado y el pollo completamente cocido.",
"Comprueba 74 °C en el centro del filete, escurre y sirve con limón. No reutilices utensilios que hayan tocado pollo crudo."
],
"pupusas":[
"Mezcla la harina de maíz precocida con agua tibia y una pizca de sal, añadiendo el agua poco a poco hasta obtener una masa suave que no se agriete. Deja reposar 5 minutos.",
"Mezcla el queso rallado con los frijoles cocidos y machacados para preparar el relleno. Divide la masa en bolas y cubre las manos con un poco de agua para evitar que se pegue.",
"Abre cada bola formando un disco grueso, coloca una cucharada de relleno en el centro y cierra la masa alrededor. Aplana con cuidado hasta formar una tortita de 1 cm, sellando cualquier grieta.",
"Calienta una plancha o sartén a fuego medio y cocina las pupusas 4–5 minutos por lado, hasta que estén doradas y el queso del interior se haya fundido. Sirve calientes."
],
"pao-queijo":[
"Precalienta el horno a 190 °C y forra una bandeja con papel de horno. Calienta la leche con una pizca de sal hasta que esté a punto de hervir; retira del fuego.",
"Coloca el almidón de tapioca en un cuenco resistente al calor. Vierte la leche caliente poco a poco mientras mezclas; deja templar hasta que puedas tocar la masa sin quemarte.",
"Incorpora los huevos uno a uno y después el queso rallado. Mezcla hasta obtener una masa pegajosa y homogénea; si está demasiado blanda, refrigera 15 minutos.",
"Con las manos ligeramente húmedas forma bolas pequeñas y colócalas separadas en la bandeja. Hornea 18–25 minutos, hasta que se inflen y estén ligeramente doradas. Sirve tibias."
],
"miso-soup":["Pon el wakame seco en un cuenco con agua fría durante 5–10 minutos, hasta que se hidrate. Escurre y corta el tofu en cubos pequeños; corta la cebolleta en rodajas finas.","Prepara el dashi: calienta el agua con el sobre o concentrado de dashi siguiendo las indicaciones del producto. Si utilizas dashi ya preparado, caliéntalo en una olla sin dejar que hierva con fuerza.","Añade el tofu y el wakame al caldo y calienta suavemente 1–2 minutos, hasta que estén calientes.","Retira la olla del fuego. Disuelve la pasta de miso en un cucharón de caldo caliente dentro de un cuenco y devuelve la mezcla a la olla. No hiervas la sopa después de añadir el miso.","Reparte en cuencos y termina con cebolleta picada. Prueba antes de añadir sal: el miso y el dashi pueden aportar suficiente sazón."],
"gallo-pinto":[
"Usa arroz blanco ya cocido y frío, y frijoles ya cocidos y escurridos. Pica la cebolla y el pimiento en cubos pequeños; ten todo preparado antes de encender el fuego.",
"Calienta el aceite en una sartén amplia a fuego medio. Sofríe la cebolla y el pimiento durante 4–5 minutos, hasta que estén tiernos.",
"Incorpora los frijoles con una o dos cucharadas de su líquido y mezcla con cuidado durante 2 minutos. Añade el arroz frío y separa los granos con una espátula para que se impregnen sin hacerse puré.",
"Saltea 4–5 minutos hasta que todo esté bien caliente. Prueba y ajusta sal; el gallo pinto debe quedar suelto y húmedo, no caldoso. Sirve caliente."
],
"ajiaco":[
"Coloca las pechugas en una olla grande con 2 litros de agua, la cebolla larga, los ajos y sal. Lleva a ebullición, retira la espuma y cocina a fuego medio-bajo 25 minutos, hasta que el pollo esté hecho.",
"Saca el pollo, deja que se temple y desmenúzalo. Mantén el caldo en la olla y añade la papa sabanera y la papa pastusa en rodajas, la papa criolla entera y la mazorca cortada en trozos. Cocina a hervor suave 25–30 minutos, removiendo ocasionalmente para que la papa criolla espese el caldo.",
"Agrega las guascas y cocina 5–8 minutos más. Devuelve el pollo desmenuzado a la olla y calienta 2 minutos. Si el caldo se reduce demasiado, añade agua caliente poco a poco.",
"Sirve caliente. Ofrece la crema de leche, las alcaparras y el aguacate por separado para que cada persona los añada a su gusto."
],
"sancocho":[
"Pon los muslos de pollo en una olla grande con el caldo, la cebolla larga, el ajo y la mitad del cilantro. Lleva a ebullición, retira la espuma y cocina a fuego medio 15 minutos.",
"Añade la mazorca en trozos y el plátano verde en rodajas gruesas. Cocina 10 minutos; incorpora después la yuca y las patatas en trozos grandes.",
"Continúa la cocción a hervor suave durante 20–25 minutos, hasta que las verduras estén tiernas y el pollo completamente cocido. Retira la espuma si aparece y añade agua caliente si hace falta mantener las piezas cubiertas.",
"Prueba y ajusta la sal. Añade el cilantro restante picado, apaga el fuego y deja reposar 5 minutos. Sirve cada porción con pollo, mazorca, yuca, plátano y patata."
],
"mac-cheese":[
"Pon una olla con abundante agua a hervir. Añade sal y cuece la pasta hasta que quede un minuto menos que el tiempo indicado en el paquete. Reserva una taza del agua y escurre.",
"En una olla aparte derrite la mantequilla a fuego medio. Añade la harina y remueve 1–2 minutos para cocinarla sin dorarla. Vierte la leche poco a poco, batiendo para evitar grumos.",
"Cocina la bechamel 4–6 minutos, removiendo, hasta que espese y cubra ligeramente la cuchara. Retira del fuego y añade el queso rallado en tandas, mezclando hasta fundir.",
"Incorpora la pasta y mezcla. Añade un poco del agua reservada si la salsa queda demasiado espesa. Prueba, ajusta sal y pimienta y sirve caliente."
]
});

Object.assign(recipeSpecificSteps,{
"ratatouille":[
"Lava la berenjena, el calabacín, los tomates y el pimiento. Corta la berenjena y el calabacín en rodajas o medias lunas de grosor parecido; corta los tomates en dados, el pimiento en tiras y la cebolla en plumas. Pica el ajo.",
"Calienta una cucharada de aceite de oliva en una cazuela amplia. Dora la berenjena por tandas durante 3–4 minutos y retírala; añade un poco más de aceite si hace falta. Repite con el calabacín para que las verduras se doren en vez de cocerse amontonadas.",
"En la misma cazuela sofríe la cebolla y el pimiento 5–6 minutos. Añade el ajo y remueve 30 segundos. Incorpora el tomate y cocina 8–10 minutos, hasta que suelte el líquido y se forme una salsa espesa.",
"Devuelve la berenjena y el calabacín a la cazuela. Mezcla con cuidado, tapa parcialmente y cocina a fuego bajo 15–20 minutos, removiendo suavemente una o dos veces, hasta que todas las verduras estén tiernas pero mantengan su forma.",
"Prueba y ajusta la sal y la pimienta. Deja reposar 5 minutos antes de servir. La ratatouille debe quedar jugosa y con las verduras reconocibles, no convertida en puré."
]
});
Object.assign(recipeSpecificSteps,{
"kotlet-mielony":[
"Pon el pan en remojo con un poco de agua durante 2 minutos y escúrrelo bien. Pica la cebolla muy fina; si prefieres un sabor suave, sofríela 3 minutos y deja que se enfríe.",
"Mezcla la carne molida con el huevo, el pan escurrido, la cebolla, sal y pimienta. Integra sin amasar en exceso para que los filetes no queden duros.",
"Divide en porciones y forma óvalos ligeramente aplanados. Pásalos por una capa fina de harina si deseas una superficie uniforme; sacude el exceso.",
"Calienta una fina capa de aceite en una sartén a fuego medio. Dora los filetes 3–4 minutos por lado. Baja el fuego, tapa y cocina otros 4–6 minutos, según el grosor.",
"Comprueba que el centro alcance 71 °C. Retira y deja reposar 2 minutos. Deben quedar dorados por fuera y completamente cocidos por dentro."
],
"manti":[
"Mezcla la harina con el huevo, agua tibia y una pizca de sal. Amasa 8 minutos, tapa y deja reposar 20 minutos. Mezcla la carne molida con la cebolla muy picada, sal y pimienta.",
"Estira la masa muy fina y corta cuadrados pequeños. Coloca una pequeña porción de carne en el centro de cada uno; junta las esquinas y pellizca los bordes para sellar bien.",
"Coloca los manti en una vaporera aceitada, sin amontonarlos, y cocina al vapor 20–25 minutos, hasta que la carne alcance 71 °C en el centro. También pueden hervirse suavemente en agua, por tandas.",
"Mezcla el yogur con el ajo machacado y una pizca de sal. Sirve los manti calientes cubiertos con el yogur; evita que el yogur hierva para que no se corte."
],
"pad-thai":[
"Hidrata los tallarines de arroz según el paquete hasta que estén flexibles pero firmes; escúrrelos. Corta el pollo y las verduras en tiras y deja todo preparado antes de encender el wok. Mezcla aparte la pasta de tamarindo, la salsa de pescado y el azúcar hasta disolverlos: esa será la salsa.",
"Saltea el pollo en un wok muy caliente con parte del aceite vegetal, en tandas, hasta que alcance 74 °C en el centro. Retíralo si el wok es pequeño para evitar que hierva en su jugo.",
"Añade un poco más de aceite y cocina el huevo removiendo hasta cuajarlo. Incorpora la zanahoria, la cebolla y el ajo y saltea brevemente para conservar su textura.",
"Añade los tallarines y la salsa preparada. Voltea y mezcla para impregnarlos sin romperlos; devuelve el pollo y agrega los brotes de soja y la cebolleta. Saltea hasta que todo esté caliente.",
"Sirve enseguida con cacahuetes picados y gajos de lima. Los fideos deben quedar flexibles y ligeramente húmedos, no apelmazados."
],
"pasta-verduras":[
"Pon agua abundante a hervir, añade sal y cuece la pasta según el paquete hasta que quede al dente. Reserva media taza del agua antes de escurrir.",
"Mientras tanto, corta el calabacín y el pimiento en dados pequeños y pica la cebolla. Calienta aceite en una sartén amplia a fuego medio.",
"Sofríe la cebolla 3 minutos. Añade el pimiento y cocina 4 minutos; incorpora el calabacín y saltea 4–5 minutos más, hasta que esté tierno pero conserve la forma.",
"Añade el tomate picado o triturado y cocina 5 minutos para formar una salsa ligera. Sazona con sal y pimienta.",
"Incorpora la pasta y un poco del agua reservada. Mezcla 1 minuto hasta que la salsa se adhiera y sirve caliente."
],
"ajiaco":[
"Coloca las pechugas en una olla grande con 2 litros de agua, la cebolla larga, el ajo y sal. Lleva a ebullición, retira la espuma y cocina a fuego medio-bajo 25 minutos, hasta que el pollo esté completamente cocido.",
"Saca el pollo, deja que se temple y desmenúzalo. Mantén el caldo en la olla y añade la papa sabanera y la papa pastusa en rodajas, la papa criolla entera y la mazorca cortada en trozos. Cocina a hervor suave 25–30 minutos, hasta que las papas estén tiernas y la criolla empiece a espesar el caldo.",
"Agrega las guascas y cocina 5–8 minutos más. Devuelve el pollo desmenuzado a la olla y calienta 2 minutos. Si el caldo se reduce demasiado, añade agua caliente poco a poco.",
"Sirve caliente. Ofrece la crema de leche, las alcaparras y el aguacate por separado para que cada persona los añada a su gusto."
],
"sancocho":[
"Pon los muslos de pollo en una olla grande con el caldo, la cebolla larga, el ajo y la mitad del cilantro. Lleva a ebullición, retira la espuma y cocina a fuego medio 15 minutos.",
"Añade la mazorca en trozos y el plátano verde en rodajas gruesas. Cocina 10 minutos; incorpora después la yuca y las patatas en trozos grandes.",
"Continúa la cocción a hervor suave durante 20–25 minutos, hasta que las verduras estén tiernas y el pollo completamente cocido. Añade agua caliente si hace falta mantener las piezas parcialmente cubiertas.",
"Prueba y ajusta la sal. Añade el cilantro restante picado, apaga el fuego y deja reposar 5 minutos. Sirve cada porción con pollo, mazorca, yuca, plátano y patata."
],
"bandeja-paisa":[
"Prepara cada componente por separado: frijoles, arroz, carne molida, plátano maduro, huevo y aguacate. La bandeja se monta al final, no se cocina todo junto.",
"Para los frijoles, sofríe cebolla, ajo y tomate; incorpora los frijoles cocidos con parte de su caldo y cocina a fuego bajo hasta espesar.",
"Dora la carne molida y añade un hogao de tomate y cebolla. Cocina hasta que esté completamente hecha, jugosa y suelta.",
"Corta el plátano maduro en tajadas y dóralas a fuego medio hasta caramelizar ambos lados. Fríe el huevo aparte hasta cuajar la clara.",
"Sirve en una bandeja amplia con porciones separadas de arroz, frijoles, carne, tajadas, huevo y aguacate."
]
});
Object.assign(recipeSpecificSteps,{
"bruschetta":[
"Corta el pan en rebanadas de 1–1,5 cm. Tuéstalas en una sartén seca o en el horno a 200 °C hasta que estén doradas por fuera y aún ligeramente tiernas en el centro.",
"Lava los tomates, retira la parte dura y córtalos en dados pequeños. Pica el ajo muy fino.",
"Mezcla el tomate con aceite de oliva y una pizca de sal. Déjalo reposar 5 minutos para que suelte un poco de jugo.",
"Frota ligeramente una cara del pan tostado con el ajo. Reparte encima el tomate aliñado y sirve de inmediato para que el pan no se ablande."
],
"tzatziki":[
"Lava el pepino y rállalo con un rallador grueso. Colócalo en un paño limpio y exprime bien para retirar el exceso de agua.",
"Pica o machaca el ajo hasta dejarlo muy fino. Exprime el limón y reserva el zumo.",
"Mezcla el yogur con el pepino escurrido, el ajo, el zumo de limón, aceite de oliva, sal y pimienta hasta integrar.",
"Refrigera 20–30 minutos para que se mezclen los sabores. Remueve y prueba antes de servir frío."
],
"crepes":[
"Coloca la harina en un bol. Añade los huevos y la mitad de la leche; bate hasta obtener una mezcla lisa sin grumos.",
"Incorpora el resto de la leche y la mantequilla derretida y mezcla. La masa debe quedar fluida, similar a una nata ligera.",
"Deja reposar la masa 15–20 minutos. Si se espesa demasiado, añade una cucharada de leche y vuelve a mezclar.",
"Calienta una sartén antiadherente a fuego medio y engrasa ligeramente con mantequilla. Vierte un cucharón pequeño y gira la sartén para cubrir el fondo con una capa fina.",
"Cocina 45–60 segundos, hasta que los bordes se despeguen; voltea y cocina 20–30 segundos más. Repite con el resto de la masa."
]
});
const recipeAmountOverrides={
  "gazpacho-andaluz": {
    "Tomate": "1 kg",
    "Pepino": "1 unidad mediana",
    "Pimiento": "1 verde italiano",
    "Ajo": "1–2 dientes",
    "Pan": "50 g de pan duro",
    "Aceite de oliva": "30 ml",
    "Vinagre de Jerez": "30 ml",
    "Agua": "250 ml",
    "Sal": "5 g"
  },
  "souvlaki-pollo": {
    "Pollo": "700 g de pechuga o contramuslo sin piel",
    "Aceite de oliva": "6 cucharadas",
    "Ajo": "4 dientes",
    "Orégano": "2 cucharaditas",
    "Miel": "1 cucharadita",
    "Limón": "1 grande (ralladura y zumo)",
    "Sal": "1½ cucharaditas",
    "Pimienta negra": "½ cucharadita"
  },
  "schnitzel": {
    "Pollo": "4 filetes (600–700 g)",
    "Huevos": "2 unidades",
    "Harina": "100 g",
    "Pan rallado": "150 g",
    "Limón": "1 mediano, en gajos",
    "Aceite vegetal": "100 ml aprox.",
    "Mantequilla": "40 g",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto"
  },
  "tajine-pollo": {
    "Pollo": "4 muslos o piernas (aprox. 1 kg)",
    "Cebolla": "1 mediana",
    "Ajo": "2 dientes",
    "Jengibre": "3 cm fresco",
    "Miel": "2 cucharadas",
    "Azafrán": "1 pizca de hebras, opcional",
    "Aceitunas": "150 g sin hueso",
    "Limón encurtido": "1 limón encurtido mediano",
    "Caldo": "200 ml",
    "Aceite de oliva": "2 cucharadas",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto"
  },
  "pierogi-carne": {
    "Harina": "350 g",
    "Carne molida": "400 g",
    "Cebolla": "1 mediana",
    "Huevos": "1 huevo para la masa",
    "Aceite de oliva": "1 cucharada",
    "Sal": "al gusto"
  },
  "dumplings": {
    "Harina": "300 g",
    "Cerdo": "300 g de carne molida",
    "Repollo": "200 g finamente picado",
    "Cebolla": "½ mediana",
    "Ajo": "2 dientes",
    "Aceite de oliva": "1 cucharada",
    "Sal": "½ cucharadita",
    "Pimienta negra": "¼ cucharadita"
  },
  "teriyaki": {
    "Pollo": "500 g en trozos",
    "Arroz": "300 g en crudo",
    "Ajo": "2 dientes",
    "Limón": "½ unidad (zumo)",
    "Salsa de soja": "4 cucharadas",
    "Aceite de oliva": "1 cucharada",
    "Azúcar": "2 cucharadas"
  },
  "tacos-pollo": {
    "Limón": "1 unidad (en gajos)"
  },
  "ceviche": {
    "Pescado blanco": "500 g de pescado apto para consumo en crudo y previamente congelado según las recomendaciones sanitarias",
    "Lima": "8–10 unidades (aprox. 200–250 ml de zumo)",
    "Cebolla roja": "1 mediana",
    "Ají": "1 pequeño, al gusto",
    "Cilantro": "½ manojo",
    "Sal": "al gusto"
  },
  "milanesa": {
    "Limón": "1 unidad (en gajos)"
  },
  "jerk-chicken": {
    "Limón": "1 unidad (zumo)"
  },
  "salmon-horno": {
    "Limón": "1 unidad (zumo y rodajas)"
  },
  "ensalada-quinoa": {
    "Aguacate": "1 unidad mediana",
    "Limón": "1 unidad (zumo)"
  },
  "minestrone": {
    "Ajo": "2 dientes",
    "Queso": "40 g rallado"
  },
  "moussaka": {
    "Carne de cordero molida": "400 g",
    "Berenjena": "2 medianas (aprox. 600 g)",
    "Patata": "275 g",
    "Tomate": "200 g triturado",
    "Cebolla": "½ grande",
    "Ajo": "1 diente",
    "Aceite de oliva": "3 cucharadas",
    "Vino tinto": "100 ml",
    "Orégano": "1½ cucharaditas",
    "Canela en polvo": "1 cucharadita",
    "Laurel": "1 hoja",
    "Azúcar": "¼ cucharada, opcional",
    "Mantequilla": "20 g",
    "Harina": "20 g",
    "Leche": "225 ml",
    "Queso parmesano": "20 g",
    "Huevos": "1 huevo pequeño",
    "Nuez moscada": "1 pizca",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto"
  },
  "manti": {
    "Harina": "300 g",
    "Carne molida": "300 g de ternera o cordero",
    "Cebolla": "1 mediana, muy picada",
    "Huevos": "1 huevo para la masa",
    "Yogur": "200 g natural sin azúcar",
    "Ajo": "2 dientes",
    "Sal": "al gusto",
    "Pimienta negra": "½ cucharadita"
  },
  "butter-chicken": {
    "Pollo": "600 g de pechuga o contramuslo",
    "Yogur": "100 g natural",
    "Tomate concentrado": "100 g",
    "Cebolla": "1 mediana",
    "Ajo": "3 dientes",
    "Jengibre": "1 cucharadita rallado",
    "Mantequilla": "20 g",
    "Nata": "250 ml",
    "Garam masala": "1 cucharada",
    "Comino": "1 cucharadita",
    "Chile en polvo": "½ cucharadita",
    "Aceite vegetal": "1 cucharada",
    "Sal": "1 cucharadita",
    "Pimienta negra": "¼ cucharadita"
  },
  "enchiladas": {
    "Pollo": "500 g",
    "Tomate": "4 medianos",
    "Cebolla": "1 mediana",
    "Ajo": "2 dientes",
    "Chile guajillo": "4 unidades sin semillas",
    "Queso": "150 g rallado",
    "Tortillas de maíz": "12 unidades",
    "Aceite de oliva": "1 cucharada",
    "Sal": "al gusto"
  },
  "bandeja-paisa": {
    "Frijoles": "400 g cocidos",
    "Arroz": "300 g en crudo",
    "Carne molida": "400 g",
    "Huevos": "4 unidades",
    "Plátano": "2 maduros",
    "Tomate": "2 medianos",
    "Cebolla": "1 mediana",
    "Ajo": "2 dientes",
    "Aguacate": "1 mediano",
    "Aceite de oliva": "4 cucharadas en total",
    "Sal": "al gusto"
  },
  "ajiaco": {
    "Mazorca de maíz": "1 unidad (250–300 g)",
    "Aguacate": "1 mediano"
  },
  "sancocho": {
    "Plátano verde": "1 unidad (250–300 g)",
    "Mazorca de maíz": "1 unidad (250–300 g)"
  },
  "aji-gallina": {
    "Pollo": "600 g de pechuga",
    "Leche": "250 ml",
    "Pan": "100 g sin corteza",
    "Ajo": "2 dientes",
    "Cebolla": "1 mediana",
    "Ají amarillo": "3 cucharadas de pasta",
    "Aceite vegetal": "2 cucharadas",
    "Arroz": "300 g en crudo",
    "Patata": "2 medianas (350 g)",
    "Sal": "al gusto"
  },
  "hallacas": {
    "Ajo": "2 dientes"
  },
  "tzatziki": {
    "Limón": "1 cucharada de zumo"
  },
  "hummus": {
    "Limón": "2 cucharadas de zumo"
  },
  "pico-gallo": {
    "Limón": "1 cucharada de zumo"
  },
  "pad-thai": {
    "Fideos de arroz": "250 g",
    "Pollo": "300 g en tiras",
    "Huevos": "2 unidades",
    "Zanahoria": "1 mediana en juliana",
    "Cebolla": "½ mediana",
    "Ajo": "2 dientes",
    "Brotes de soja": "100 g",
    "Cebolleta": "2 tallos",
    "Salsa de pescado": "2 cucharadas",
    "Tamarindo": "2 cucharadas de pasta",
    "Azúcar": "1 cucharada",
    "Cacahuetes": "40 g tostados y picados",
    "Lima": "1 unidad en gajos",
    "Aceite vegetal": "2 cucharadas"
  }
};

const dishes = [
["paella-valenciana","Paella valenciana","España","Españolas","Almuerzo",65,"Arroz,Pollo,Conejo,Judías verdes,Garrofón,Tomate,Agua,Aceite de oliva,Pimentón dulce,Azafrán,Sal","rice"],
["gazpacho-andaluz","Gazpacho andaluz","España","Españolas","Almuerzo · Cena",15,"Tomate,Pepino,Pimiento,Ajo,Pan,Aceite de oliva,Vinagre de Jerez,Agua,Sal","cold"],
["croquetas-pollo","Croquetas caseras de pollo","España","Españolas","Cena",50,"Pollo,Leche,Harina,Mantequilla,Huevos,Pan rallado,Aceite de oliva,Sal,Nuez moscada","fry"],
["fabada-asturiana","Fabada asturiana","España","Españolas","Almuerzo",150,"Fabes,Chorizo,Morcilla,Lacón,Panceta,Cebolla,Ajo,Laurel,Azafrán,Agua,Sal","stew"],
["patatas-riojana","Patatas a la riojana","España","Españolas","Almuerzo",40,"Patata,Chorizo,Pimiento verde,Pimiento rojo seco,Cebolla,Ajo,Caldo,Aceite de oliva,Sal,Pimentón dulce,Laurel,Guindilla,Perejil","stew"],
["pollo-chilindron","Pollo al chilindrón","España","Españolas","Almuerzo",45,"Pollo,Pimiento rojo,Pimiento verde,Tomate,Cebolla,Ajo,Jamón serrano,Vino blanco,Aceite de oliva,Sal","stew"],
["merluza-verde","Merluza en salsa verde","España","Pescados","Cena",25,"Merluza,Ajo,Perejil,Caldo de pescado,Harina,Aceite de oliva,Sal","stew"],
["salmorejo","Salmorejo cordobés","España","Españolas","Almuerzo",15,"Tomate,Pan,Ajo,Huevos,Aceite de oliva,Vinagre de Jerez,Jamón serrano,Sal","cold"],
["empanada-gallega","Empanada gallega de pollo","España","Españolas","Cena",105,"Harina,Agua,Levadura seca,Pollo,Tomate,Cebolla,Pimiento,Huevos,Aceite de oliva,Sal","bake"],
["arroz-leche","Arroz con leche","España","Postres","Postre",45,"Arroz,Leche,Agua,Canela en rama,Corteza de limón,Azúcar,Mantequilla,Sal","dessert"],
["lasana-carne","Lasaña casera de carne","Italia","Italianas","Almuerzo · Cena",75,"Pasta,Carne molida,Tomate,Cebolla,Ajo,Aceite de oliva,Queso,Leche,Harina,Sal,Pimienta negra,Mantequilla","bake"],
["risotto-champinones","Risotto de champiñones","Italia","Italianas","Almuerzo",35,"Arroz,Champiñones,Cebolla,Ajo,Queso,Caldo,Aceite de oliva,Sal,Pimienta negra,Mantequilla","rice"],
["carbonara","Pasta a la carbonara","Italia","Italianas","Cena",25,"Pasta,Guanciale,Pecorino romano,Yemas de huevo,Sal,Pimienta negra","pasta"],
["pizza-margarita","Pizza margarita casera","Italia","Italianas","Cena",120,"Harina,Agua,Levadura seca,Tomate triturado,Queso mozzarella,Albahaca fresca,Aceite de oliva,Sal","bake"],
["gnocchi-patata","Ñoquis de patata con salsa de tomate","Italia","Italianas","Almuerzo",50,"Patata,Harina,Huevos,Tomate,Ajo,Aceite de oliva,Queso,Sal","pasta"],
["minestrone","Sopa minestrone","Italia","Sopas","Cena",40,"Alubias,Tomate,Zanahoria,Calabacín,Cebolla,Ajo,Pasta,Caldo,Queso,Aceite de oliva,Sal,Pimienta negra","soup"],
["pollo-parmesana","Pollo a la parmesana","Italia","Italianas","Almuerzo",45,"Pechuga de pollo,Harina,Huevo,Pan rallado,Tomate triturado,Queso,Aceite de oliva,Sal","bake"],
["bruschetta","Bruschetta de tomate","Italia","Italianas","Desayuno · Cena",12,"Pan,Tomate,Ajo,Aceite de oliva,Sal","cold"],
["moussaka","Musaka griega","Grecia","Griegas","Almuerzo",120,"Carne de cordero molida,Berenjena,Patata,Tomate,Cebolla,Ajo,Aceite de oliva,Vino tinto,Orégano,Canela en polvo,Laurel,Azúcar,Mantequilla,Harina,Leche,Queso parmesano,Huevos,Nuez moscada,Sal,Pimienta negra","bake"],
["souvlaki-pollo","Souvlaki de pollo","Grecia","Griegas","Almuerzo",30,"Pollo,Aceite de oliva,Ajo,Orégano,Miel,Limón,Sal,Pimienta negra","grill"],
["tzatziki","Tzatziki griego","Grecia","Griegas","Acompañamiento",10,"Yogur,Pepino,Ajo,Limón,Aceite de oliva,Sal,Pimienta negra","cold"],
["pierogi-carne","Pierogi polacos de carne","Polonia","Polacas","Almuerzo · Cena",75,"Harina,Carne molida,Cebolla,Huevos,Aceite de oliva,Sal","dumpling"],
["bigos","Bigos polaco","Polonia","Polacas","Almuerzo",210,"Repollo,Chucrut,Cerdo,Salchicha ahumada polaca,Cebolla,Tomate,Setas secas,Ciruelas pasas,Laurel,Aceite de oliva,Sal,Pimienta negra","stew"],
["zurek","Żurek polaco casero","Polonia","Polacas","Almuerzo",70,"Caldo,Salchicha blanca polaca,Huevos,Ajo,Cebolla,Zakwas de centeno,Mejorana,Sal,Pimienta negra","soup"],
["placki-ziemniaczane","Placki ziemniaczane (tortitas polacas de patata)","Polonia","Polacas","Cena",30,"Patata,Huevos,Harina,Cebolla,Yogur,Aceite de oliva,Sal","fry"],
["golabki","Gołąbki (rollitos polacos de repollo)","Polonia","Polacas","Almuerzo",80,"Repollo,Carne molida,Arroz,Cebolla,Ajo,Huevos,Perejil,Tomate,Aceite de oliva,Sal,Pimienta negra","stew"],
["goulash","Goulash húngaro","Hungría","Europeas","Almuerzo",100,"Carne de res,Patata,Zanahoria,Chirivía,Pimiento verde,Cebolla,Ajo,Tomate,Aceite vegetal,Sal,Pimienta negra,Pimentón dulce,Comino,Apio,Laurel","stew"],
["schnitzel","Schnitzel de pollo","Austria","Europeas","Almuerzo",30,"Pollo,Huevos,Harina,Pan rallado,Limón,Aceite vegetal,Mantequilla,Sal,Pimienta negra","fry"],
["ratatouille","Ratatouille provenzal","Francia","Europeas","Cena",55,"Berenjena,Calabacín,Tomate,Pimiento,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","bake"],
["quiche-verduras","Quiche casera de verduras","Francia","Europeas","Cena",55,"Harina,Huevos,Leche,Queso,Espinaca,Cebolla,Sal,Mantequilla","bake"],
["crepes","Crepes caseros","Francia","Desayunos","Desayuno",25,"Harina,Leche,Huevos,Mantequilla","pancake"],
["fish-pie","Pastel británico de pescado","Reino Unido","Europeas","Cena",55,"Pescado blanco,Patata,Leche,Mantequilla,Guisantes,Harina,Caldo de pescado,Perejil,Sal,Pimienta negra","bake"],
["manti","Manti turcos con yogur","Turquía","Árabes","Almuerzo",70,"Harina,Carne molida,Cebolla,Huevos,Yogur,Ajo,Sal,Pimienta negra","dumpling"],
["falafel","Falafel casero de garbanzos","Líbano","Árabes","Almuerzo · Cena",35,"Garbanzos,Cebolla,Ajo,Perejil,Aceite de oliva,Sal","fry"],
["hummus","Hummus tradicional","Líbano","Árabes","Acompañamiento",10,"Garbanzos,Limón,Ajo,Aceite de oliva,Sal","cold"],
["shakshuka-verde","Shakshuka verde de espinacas","Túnez","Árabes","Desayuno",25,"Huevos,Espinaca,Calabacín,Pimiento verde,Cebolleta,Guisantes,Ajo,Chile verde,Aceite de oliva,Sal,Pimienta negra,Comino,Nuez moscada,Lima,Crema fresca,Queso feta","stew"],
["couscous","Cuscús marroquí con verduras","Marruecos","Árabes","Almuerzo",40,"Cuscús,Cebolla,Zanahoria,Chirivía,Calabacín,Garbanzo,Tomate,Concentrado de tomate,Naranja,Cilantro,Aceite vegetal,Cúrcuma,Jengibre,Canela en polvo,Caldo,Pimienta negra,Sal","steam"],
["tajine-pollo","Tajín marroquí de pollo y limón","Marruecos","Árabes","Almuerzo",65,"Pollo,Cebolla,Ajo,Jengibre,Miel,Azafrán,Aceitunas,Limón encurtido,Caldo,Aceite de oliva,Sal,Pimienta negra","stew"],
["biryani","Biryani de pollo","India","Asiáticas","Almuerzo",90,"Arroz basmati,Pollo,Yogur,Cebolla,Ajo,Jengibre,Garam masala,Cúrcuma,Chile en polvo,Comino,Canela en rama,Cardamomo,Clavo,Cilantro,Menta,Ghee,Sal","rice"],
["butter-chicken","Pollo mantequilla indio","India","Asiáticas","Almuerzo",45,"Pollo,Yogur,Tomate concentrado,Cebolla,Ajo,Jengibre,Mantequilla,Nata,Garam masala,Comino,Chile en polvo,Aceite vegetal,Sal,Pimienta negra","stew"],
["dal-tadka","Dal tadka de lentejas","India","Asiáticas","Almuerzo · Cena",35,"Lentejas,Agua,Tomate,Cebolla,Ajo,Jengibre,Comino,Cúrcuma,Semillas de mostaza,Chile seco,Aceite de oliva,Cilantro,Sal","stew"],
["naan","Pan naan casero","India","Asiáticas","Acompañamiento",100,"Harina,Yogur,Leche,Levadura seca,Aceite de oliva,Sal","bake"],
["pad-thai","Pad thai casero de pollo","Tailandia","Asiáticas","Almuerzo",30,"Fideos de arroz,Pollo,Huevos,Zanahoria,Cebolla,Ajo,Brotes de soja,Cebolleta,Salsa de pescado,Tamarindo,Azúcar,Cacahuetes,Lima,Aceite vegetal","stir"],
["fried-rice","Arroz frito chino con verduras","China","Asiáticas","Almuerzo",20,"Arroz,Huevos,Zanahoria,Guisantes,Cebolla,Aceite de oliva,Sal","stir"],
["dumplings","Dumplings chinos de cerdo","China","Asiáticas","Cena",55,"Harina,Cerdo,Repollo,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","dumpling"],
["teriyaki","Pollo teriyaki japonés","Japón","Asiáticas","Almuerzo",30,"Pollo,Arroz,Ajo,Limón,Salsa de soja,Aceite de oliva,Azúcar","stew"],
["miso-soup","Sopa japonesa de miso y tofu","Japón","Sopas","Cena",20,"Dashi,Miso,Tofu,Wakame,Cebolleta,Espinaca,Agua","soup"],
["bibimbap","Bibimbap coreano casero","Corea del Sur","Asiáticas","Almuerzo",40,"Arroz,Huevos,Zanahoria,Espinaca,Champiñones,Aceite de oliva","rice"],
["kimchi-pancake","Tortitas coreanas de verduras","Corea del Sur","Asiáticas","Cena",20,"Kimchi,Salmuera de kimchi,Cebolleta,Harina,Harina de arroz,Huevos,Aceite vegetal,Azúcar,Salsa de soja,Vinagre de arroz,Aceite de sésamo,Semillas de sésamo","pancake"],
["pho","Phở gà vietnamita de pollo","Vietnam","Asiáticas","Almuerzo",100,"Pollo,Fideos de arroz,Cebolla,Jengibre,Anís estrellado,Canela en rama,Caldo,Salsa de pescado,Cilantro,Lima,Brotes de soja,Sal","soup"],
["spring-rolls","Rollitos vietnamitas frescos","Vietnam","Asiáticas","Cena",25,"Pollo,Zanahoria,Pepino,Lechuga,Papel de arroz","cold"],
["tacos-pollo","Tacos mexicanos de pollo","México","Mexicanas","Almuerzo · Cena",25,"Pollo,Tomate,Cebolla,Limón,Maíz,Aceite de oliva,Sal,Pimienta negra","taco"],
["enchiladas","Enchiladas rojas de pollo","México","Mexicanas","Almuerzo",45,"Pollo,Tomate,Cebolla,Ajo,Chile guajillo,Queso,Tortillas de maíz,Aceite de oliva,Sal","bake"],
["chilaquiles","Chilaquiles rojos con huevo","México","Mexicanas","Desayuno",25,"Tortillas de maíz,Tomate,Chile guajillo,Ajo,Cebolla,Aceite vegetal,Epazote,Sal,Huevos,Crema ácida,Queso fresco,Frijoles negros","stew"],
["pozole","Pozole rojo de cerdo","México","Mexicanas","Almuerzo",150,"Cerdo,Maíz pozolero,Chile guajillo,Chile ancho,Ajo,Cebolla,Orégano,Laurel,Agua,Caldo,Repollo,Rábano,Limón,Sal","soup"],
["pico-gallo","Pico de gallo","México","Mexicanas","Acompañamiento",10,"Tomate,Cebolla,Limón,Perejil,Sal,Pimienta negra","cold"],
["bandeja-paisa","Bandeja paisa casera","Colombia","Colombianas","Almuerzo",100,"Frijoles,Arroz,Carne molida,Huevos,Plátano,Tomate,Cebolla,Ajo,Aguacate,Aceite de oliva,Sal","plate"],
["ajiaco","Ajiaco colombiano","Colombia","Colombianas","Almuerzo",90,"Pechuga de pollo,Papa sabanera,Papa criolla,Papa pastusa,Mazorca de maíz,Cebolla larga,Ajo,Guascas,Crema de leche,Alcaparras,Aguacate,Sal","soup"],
["sancocho","Sancocho de pollo","Colombia","Colombianas","Almuerzo",110,"Muslos de pollo,Yuca,Plátano verde,Mazorca de maíz,Patata,Cebolla larga,Ajo,Cilantro,Caldo,Sal","soup"],
["patacones","Patacones colombianos","Colombia","Colombianas","Acompañamiento",25,"Plátano,Ajo,Aceite de oliva,Sal","fry"],
["arepa-rellena","Arepa colombiana rellena de queso","Colombia","Colombianas","Desayuno",20,"Harina de maíz precocida,Agua,Queso blanco,Sal,Mantequilla","grill"],
["aji-gallina","Ají de gallina peruano","Perú","Peruanas","Almuerzo",45,"Pollo,Leche,Pan,Ajo,Cebolla,Ají amarillo,Aceite vegetal,Arroz,Patata,Sal","stew"],
["lomo-saltado","Lomo saltado peruano","Perú","Peruanas","Almuerzo",25,"Carne de res,Patata,Tomate,Cebolla,Ajo,Arroz,Salsa de soja,Vinagre,Cilantro,Aceite de oliva,Sal","stir"],
["ceviche","Ceviche peruano de pescado","Perú","Peruanas","Almuerzo",25,"Pescado blanco,Lima,Cebolla roja,Ají,Cilantro,Sal","cold"],
["arroz-chaufa","Arroz chaufa peruano","Perú","Peruanas","Almuerzo",25,"Arroz,Huevos,Pollo,Cebolla,Zanahoria,Cebolleta,Salsa de soja,Aceite de oliva","stir"],
["pabellon","Pabellón criollo venezolano","Venezuela","Latinoamericanas","Almuerzo",90,"Carne de res,Caraotas negras,Arroz,Plátano maduro,Cebolla,Pimiento rojo,Ajo,Tomate triturado,Aceite vegetal,Comino,Orégano,Salsa inglesa,Laurel,Caldo,Sal,Pimienta negra","plate"],
["hallacas","Hallacas venezolanas sencillas","Venezuela","Latinoamericanas","Almuerzo",120,"Harina de maíz,Pollo,Cerdo,Tomate,Cebolla,Ajo,Aceite de oliva,Sal,Harina","steam"],
["feijoada","Feijoada brasileña","Brasil","Latinoamericanas","Almuerzo",150,"Frijoles,Cerdo,Chorizo,Cebolla,Ajo,Aceite vegetal,Arroz,Sal","stew"],
["pao-queijo","Pão de queijo brasileño","Brasil","Latinoamericanas","Desayuno",35,"Almidón de tapioca,Queso,Huevos,Leche,Sal","bake"],
["asado-empanadas","Empanadas argentinas de carne","Argentina","Latinoamericanas","Almuerzo · Cena",55,"Harina,Carne molida,Cebolla,Huevos,Aceite de oliva,Sal,Pimienta negra","bake"],
["locro","Locro argentino de calabaza","Argentina","Latinoamericanas","Almuerzo",100,"Calabaza,Maíz,Frijoles,Cebolla,Patata,Aceite de oliva,Sal","stew"],
["milanesa","Milanesa casera de pollo","Argentina","Latinoamericanas","Almuerzo",30,"Pollo,Huevos,Pan,Harina,Limón,Aceite de oliva,Sal,Pimienta negra","fry"],
["gallo-pinto","Gallo pinto costarricense","Costa Rica","Latinoamericanas","Desayuno",20,"Arroz,Frijoles,Cebolla,Pimiento,Aceite de oliva,Sal","stir"],
["pupusas","Pupusas salvadoreñas de queso y frijol","El Salvador","Latinoamericanas","Cena",35,"Harina de maíz,Queso,Frijoles,Sal,Harina","grill"],
["mangú","Mangú dominicano con cebolla","República Dominicana","Latinoamericanas","Desayuno",30,"Plátano,Cebolla,Aceite de oliva,Vinagre,Sal,Mantequilla","mash"],
["jerk-chicken","Pollo jamaicano especiado","Jamaica","Latinoamericanas","Almuerzo",50,"Pollo,Ajo,Limón,Cebolla,Sal,Pimienta negra","bake"],
["pancakes","Pancakes esponjosos","Estados Unidos","Desayunos","Desayuno",20,"Harina,Leche,Huevos,Mantequilla,Sal","pancake"],
["mac-cheese","Macarrones con queso","Estados Unidos","Italianas","Cena",25,"Pasta,Leche,Queso,Mantequilla,Harina,Sal,Pimienta negra","pasta"],
["chili","Chili con carne","Estados Unidos","Latinoamericanas","Almuerzo",50,"Carne molida,Frijoles,Tomate,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","stew"],
["banana-bread","Pan de banano casero","Estados Unidos","Postres","Merienda",60,"Plátano,Harina,Huevos,Leche,Mantequilla","bake"],
["salmon-horno","Salmón al horno con verduras","Noruega","Pescados","Cena",30,"Salmón,Patata,Zanahoria,Limón,Aceite de oliva,Sal,Pimienta negra","bake"],
["sopa-calabaza","Crema de calabaza","Global","Sopas","Cena",30,"Calabaza,Cebolla,Ajo,Leche,Aceite de oliva,Sal,Pimienta negra","soup"],
["ensalada-quinoa","Ensalada de quinoa y verduras","Global","Vegetarianas","Almuerzo · Cena",25,"Quinoa,Tomate,Pepino,Aguacate,Limón,Aceite de oliva,Sal,Pimienta negra","cold"],
["brownies","Brownies caseros de chocolate","Estados Unidos","Postres","Postre",40,"Harina,Huevos,Mantequilla,Chocolate,Azúcar","bake"],
["flan-huevo","Flan casero de huevo","España","Postres","Postre",55,"Huevos,Leche,Azúcar","dessert"],
["albondigas-tomate","Albóndigas caseras en salsa de tomate","España","Caseras","Almuerzo",45,"Carne molida,Huevos,Pan,Tomate,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","stew"],
["pollo-guisado-patatas","Pollo guisado con patatas","Casera","Caseras","Almuerzo",50,"Pollo,Patata,Zanahoria,Tomate,Cebolla,Ajo,Aceite de oliva,Sal","stew"],
["judias-patata-huevo","Judías verdes con patatas y huevo","España","Caseras","Almuerzo · Cena",30,"Judías verdes,Patata,Huevos,Ajo,Aceite de oliva,Sal","stew"],
["pasta-verduras","Macarrones con verduras salteadas","Casera","Caseras","Almuerzo · Cena",25,"Pasta,Calabacín,Pimiento,Tomate,Cebolla,Aceite de oliva,Sal,Pimienta negra","pasta"],
["crema-calabacin","Crema casera de calabacín","Casera","Caseras","Cena",30,"Calabacín,Patata,Cebolla,Leche,Aceite de oliva,Sal","soup"],
["arroz-cubana","Arroz a la cubana con huevo y tomate","España","Caseras","Almuerzo",25,"Arroz,Huevos,Tomate,Aceite de oliva,Sal","rice"],
["tortilla-calabacin","Tortilla casera de calabacín y cebolla","España","Caseras","Cena",25,"Huevos,Calabacín,Cebolla,Aceite de oliva,Sal","pancake"],
["patatas-pobres","Patatas a lo pobre con pimiento y cebolla","España","Caseras","Cena",35,"Patata,Cebolla,Pimiento,Ajo,Aceite de oliva,Sal","stew"],
["sopa-pollo-casera","Sopa casera de pollo y verduras","Casera","Sopas","Cena",45,"Pollo,Zanahoria,Patata,Cebolla,Ajo,Caldo,Sal","soup"],
["arroz-verduras-casero","Arroz casero con verduras","Casera","Caseras","Almuerzo",35,"Arroz,Zanahoria,Guisantes,Pimiento,Tomate,Cebolla,Aceite de oliva,Sal","rice"],
["lentejas-caseras-verduras","Lentejas caseras con verduras","Casera","Caseras","Almuerzo · Cena",40,"Lentejas,Zanahoria,Patata,Tomate,Cebolla,Ajo,Aceite de oliva,Sal","stew"],
["pollo-sudado-colombiano","Pollo sudado casero","Colombia","Colombianas","Almuerzo",50,"Pollo,Patata,Tomate,Cebolla,Ajo,Zanahoria,Aceite de oliva,Sal","stew"],
["carne-molida-papas","Carne molida guisada con papas","Casera","Caseras","Almuerzo",30,"Carne molida,Patata,Tomate,Cebolla,Ajo,Aceite de oliva,Sal,Pimienta negra","stew"],
["huevos-pericos","Huevos pericos colombianos","Colombia","Colombianas","Desayuno",12,"Huevos,Tomate,Cebolla larga,Aceite de oliva,Sal","stew"],
["kotlet-mielony","Kotlet mielony (filete ruso polaco)","Polonia","Polacas","Almuerzo",30,"Carne molida,Huevos,Pan,Cebolla,Aceite de oliva,Sal,Pimienta negra,Harina","fry"],
["sopa-tomate-arroz","Sopa casera de tomate con arroz","Casera","Sopas","Cena",30,"Tomate,Arroz,Caldo,Cebolla,Ajo,Aceite de oliva,Sal","soup"]
];
const categories=[...new Set(dishes.map(d=>d[3]))];
const emoji={"Carne de res":"🥩","Salmón":"🐟","Almidón de tapioca":"🌾","Chocolate":"🍫","Arroz":"🍚","Quinoa":"🌾","Pollo":"🍗","Tomate":"🍅","Cebolla":"🧅","Ajo":"🧄","Patata":"🥔","Zanahoria":"🥕","Pimiento":"🫑","Queso":"🧀","Leche":"🥛","Lentejas":"🫘","Frijoles":"🫘","Maíz":"🌽","Harina":"🌾","Pan":"🍞","Carne molida":"🥩","Cerdo":"🥓","Espinaca":"🥬","Champiñones":"🍄","Limón":"🍋","Aguacate":"🥑","Plátano":"🍌","Yogur":"🥣","Pepino":"🥒","Repollo":"🥬","Mantequilla":"🧈","Perejil":"🌿","Alubias":"🫘","Pescado blanco":"🐟","Calabacín":"🥒","Judías verdes":"🫛","Garbanzos":"🫘","Chorizo":"🌭","Caldo":"🍲","Harina de maíz":"🌽","Berenjena":"🍆","Guisantes":"🟢","Cuscús":"🌾","Tofu":"🧊","Miso":"🥣","Lechuga":"🥬","Yuca":"🍠","Calabaza":"🎃","Azúcar":"🍬","Aceite de oliva":"🫒"};
const allNames=[...new Set(dishes.flatMap(d=>d[6].split(",")))];
const amount=(name)=>({"Aceite de oliva":"2 cucharadas","Sal":"al gusto","Pimienta negra":"al gusto","Pimentón dulce":"½ cucharadita","Mantequilla":"25 g","Azúcar":"1 cucharada","Lentejas":"250 g","Zanahoria":"2 medianas","Carne de res":"500 g","Salmón":"4 filetes (500 g)","Almidón de tapioca":"250 g","Chocolate":"150 g","Arroz":"300 g","Quinoa":"250 g","Pollo":"600 g","Pechuga de pollo":"300 g","Tomate":"3 medianos","Tomate triturado":"150 g","Pan rallado":"60 g","Huevo":"2 unidades","Aceite de oliva":"2 cucharadas","Cebolla":"1 mediana","Ajo":"3 dientes","Patata":"600 g","Papa sabanera":"4 unidades (600 g)","Papa criolla":"2 unidades (200 g)","Papa pastusa":"2 unidades (300 g)","Pechuga de pollo":"2 unidades (600 g)","Muslos de pollo":"4 unidades (800 g)","Mazorca de maíz":"1 unidad","Cebolla larga":"1 tallo","Guascas":"1 ramita","Crema de leche":"100 ml","Alcaparras":"2 cucharadas","Aguacate":"1 unidad","Yuca":"350 g","Plátano verde":"1 unidad","Cilantro":"1 manojo pequeño","Queso":"150 g","Huevos":"4 unidades","Harina":"250 g","Harina de maíz":"300 g","Leche":"500 ml","Limón":"1 unidad","Pimiento":"1 mediano","Caldo":"1 litro","Pepino":"1 mediano","Pan":"4 rebanadas","Aceite de oliva":"2 cucharadas","Carne molida":"500 g","Cerdo":"500 g","Chorizo":"150 g","Espinaca":"150 g","Champiñones":"250 g","Yogur":"200 g","Repollo":"½ unidad","Berenjena":"1 grande","Guisantes":"150 g","Cuscús":"250 g","Tofu":"250 g","Miso":"2 cucharadas de pasta de miso","Lechuga":"1 pequeña","Yuca":"400 g","Calabaza":"500 g","Azúcar":"100 g","Canela":"1 cucharadita","Calabacín":"1 mediano","Judías verdes":"250 g","Alubias":"400 g cocidas","Garbanzos":"400 g cocidos","Garbanzo":"200 g cocido","Frijoles":"400 g cocidos","Aguacate":"1 unidad","Maíz":"250 g","Plátano":"2 unidades","Mantequilla":"50 g","Perejil":"1 manojo pequeño","Yogur natural":"200 g","Pasta":"300 g","Boniato":"2 medianos","Pescado blanco":"500 g","Tortillas":"8 unidades","Berenjena":"1 grande","Guisantes":"150 g","Azúcar":"100 g","Calabaza":"500 g","Sal":"al gusto"}[name]||"1 unidad");
const steps={
rice:["Antes de empezar, mide el arroz y el líquido que indica la receta. Lava y escurre el arroz solo si la variedad lo requiere. Pica la cebolla y el ajo finamente; corta las demás verduras y la proteína en piezas de tamaño parecido para que se cocinen de manera uniforme.","Calienta una olla amplia a fuego medio con una cucharada de aceite. Sofríe la cebolla durante 3–4 minutos, removiendo, hasta que esté transparente. Añade el ajo y cocina 30 segundos. Incorpora las verduras más firmes y después la proteína; dóralas por fuera sin amontonarlas. Si la receta lleva pimentón en polvo, aparta la olla del fuego antes de añadirlo y remueve unos segundos para que no se queme.","Agrega el arroz y remueve durante 1 minuto para que se impregne del sofrito. Vierte el líquido caliente medido y ajusta la sal. Cuando empiece a hervir, baja el fuego al mínimo y tapa. No remuevas durante la cocción para evitar que el arroz quede pastoso.","Cocina el tiempo indicado para el tipo de arroz, comprobando al final que esté tierno y que la proteína esté completamente cocida. Si se seca antes de tiempo, añade un poco de líquido caliente. Apaga, deja reposar tapado 5 minutos y separa los granos suavemente con un tenedor."],
stew:["Lava y seca las verduras. Pica la cebolla y el ajo; corta el resto de ingredientes en trozos regulares. Seca la carne o el pollo con papel de cocina y sazona ligeramente. Ten preparado el caldo o el agua antes de encender el fuego.","Calienta una cucharada de aceite en una olla a fuego medio. Si la receta lleva carne o pollo, dóralos en tandas para que tomen color en vez de hervirse y retíralos a un plato. Si es un guiso vegetal, omite este paso. En la misma olla sofríe la cebolla 4–5 minutos, añade el ajo durante 30 segundos y luego el tomate. Si utilizas pimentón en polvo, retira primero la olla del fuego, incorpóralo y remueve brevemente para evitar que se queme.","Si retiraste carne o pollo, devuélvelos a la olla. Incorpora las verduras y legumbres que indique la receta. Añade caldo o agua hasta cubrir parcialmente los ingredientes. Raspa el fondo con una cuchara para integrar los jugos dorados. Cuando rompa el hervor, baja el fuego y tapa dejando una pequeña salida de vapor.","Cocina a fuego suave, con burbujeo ligero, hasta que las verduras estén tiernas y la carne se pueda cortar fácilmente. El tiempo depende del corte y del tamaño de los trozos. Comprueba que pollo y otras aves alcancen 74 °C en el centro. Ajusta sal y espesor; deja reposar 5 minutos antes de servir."],
soup:["Lava, pela cuando corresponda y corta las verduras en trozos de tamaño similar para que se ablanden al mismo tiempo. Pica la cebolla y el ajo por separado. Si la receta incluye legumbres secas, deben estar previamente remojadas y cocidas según su variedad; no las añadas crudas sin ajustar el tiempo.","Pon una olla a fuego medio con una cucharada de aceite. Añade la cebolla y cocínala 3–4 minutos hasta que esté transparente. Incorpora el ajo y remueve 30 segundos. Añade las verduras más duras primero y sofríe 2 minutos para potenciar su sabor.","Vierte el caldo o agua caliente hasta cubrir los ingredientes. Sube el fuego hasta que hierva suavemente, después bájalo y tapa parcialmente. Cocina hasta que las verduras se atraviesen fácilmente con un tenedor; añade las verduras delicadas o la pasta en el momento que corresponda para que no se deshagan.","Prueba y ajusta la sal. Para una crema, tritura con cuidado y añade líquido poco a poco hasta conseguir la textura deseada; para una sopa con trozos, deja todo entero. Si utilizas lácteos, incorpóralos al final a fuego bajo sin dejar que hiervan con fuerza. Sirve cuando esté caliente, no hirviendo."],
bake:["Precalienta el horno a 190 °C, con calor arriba y abajo, salvo que la receta indique otra temperatura. Lava y seca los ingredientes. Corta las verduras en piezas de grosor parecido; seca bien la proteína para favorecer el dorado. Engrasa ligeramente la bandeja o utiliza papel de horno.","Coloca primero en la bandeja los ingredientes que necesitan más tiempo. Añade aceite y condimentos y mezcla para cubrirlos ligeramente. Distribuye todo en una sola capa, dejando espacio entre las piezas; si la bandeja queda llena, utiliza dos para evitar que los alimentos se cuezan al vapor.","Hornea en la altura central. A mitad del tiempo, gira la bandeja y remueve o voltea las piezas para que se doren de forma uniforme. Comprueba la cocción con un tenedor y, si hay pollo, mide 74 °C en la parte más gruesa sin tocar el hueso. No te guíes solo por el color exterior.","Retira cuando las verduras estén tiernas y la superficie dorada. Deja reposar la carne 3–5 minutos antes de cortarla para conservar sus jugos. Si algunos ingredientes se doran demasiado pronto, cúbrelos flojamente con papel de aluminio y continúa hasta que el centro esté cocido."],
pasta:["Pon una olla grande con abundante agua al fuego. Cuando hierva, añade sal y después la pasta. Remueve durante el primer minuto para evitar que se pegue y cuécela el tiempo indicado en el paquete, probándola un minuto antes si la quieres al dente. Antes de escurrir, reserva una taza del agua de cocción.","Mientras se cuece la pasta, prepara la salsa. Pica la cebolla y el ajo finamente. Calienta una sartén a fuego medio con aceite; cocina la cebolla 3–4 minutos hasta que esté blanda, añade el ajo 30 segundos y luego incorpora el ingrediente principal de la salsa. Cocina hasta que esté tierno y bien caliente. Si la lista incluye especias en polvo, añade solo esas especias y evita que se quemen.","Escurre la pasta sin enjuagarla y pásala directamente a la sartén con la salsa. Añade un chorrito del agua reservada y mezcla a fuego bajo durante 1 minuto. El almidón del agua ayuda a que la salsa se adhiera; agrega más poco a poco si queda seca.","Prueba y ajusta sal y pimienta. Añade queso, hierbas o un toque de aceite solo si corresponden a la receta. Sirve enseguida. La salsa debe envolver la pasta, no quedar acumulada como líquido en el fondo."],
cold:["Lava y seca cuidadosamente todos los ingredientes frescos.","Corta o machaca los ingredientes según la textura propia del plato.","Mezcla con el aliño y los condimentos tradicionales; ajusta la acidez y la sazón.","Refrigera brevemente si corresponde y sirve fresco."],
fry:["Corta los ingredientes en tamaños uniformes y seca bien las superficies para evitar salpicaduras. Si vas a empanar, prepara tres recipientes separados: harina, huevo batido y pan rallado. Sazona antes de empezar y deja las piezas listas en una bandeja.","Vierte aceite suficiente para cubrir el fondo de la sartén y calienta a fuego medio. Está listo cuando una pequeña miga burbujea al contacto, sin que el aceite humee. Cocina pocas piezas por tanda: si llenas la sartén, baja la temperatura y el alimento absorbe más aceite.","Coloca las piezas alejándolas de ti. Dóralas por el primer lado sin moverlas constantemente y dales la vuelta cuando se desprendan con facilidad. Ajusta el fuego para que el exterior no se queme antes de que el interior esté cocido. En pollo, comprueba 74 °C en el centro.","Retira con pinzas y deja escurrir sobre una rejilla o papel absorbente. Cocina las siguientes tandas y deja que el aceite recupere temperatura entre ellas. Sirve recién hecho; no apiles las piezas si quieres conservar el crujiente."],
grill:["Corta la proteína o las verduras en piezas de grosor uniforme. Mezcla el aliño indicado y distribúyelo por todas las caras. Si contiene limón o vinagre, no prolongues demasiado el marinado de piezas pequeñas porque puede cambiar su textura. Seca el exceso de marinada antes de llevarla a la plancha.","Calienta una plancha o sartén amplia a fuego medio-alto durante 2–3 minutos y úntala con una película fina de aceite. Debe estar caliente para dorar, pero no humeante. Coloca las piezas dejando espacio entre ellas.","Deja que se doren antes de girarlas; moverlas continuamente impide que formen costra. Cocina el segundo lado hasta alcanzar el punto seguro: el pollo debe llegar a 74 °C en el centro. Las verduras estarán listas cuando estén doradas por fuera y tiernas al pincharlas.","Retira a un plato limpio y deja reposar la carne 3–5 minutos. No reutilices el plato ni el aliño que estuvieron en contacto con proteína cruda. Sirve con los acompañamientos propios de la receta."],
dumpling:["Prepara el relleno picando muy fino los ingredientes y mezclándolos hasta integrar.","Forma la masa o utiliza discos preparados; coloca una pequeña porción de relleno en cada uno.","Humedece los bordes, pliega y sella firmemente para que no se abran.","Cocina al vapor, hervidos o en sartén según el estilo, hasta que el relleno esté completamente cocido."],
pancake:["Mezcla los ingredientes secos y líquidos por separado; une sin batir en exceso.","Deja reposar la masa unos minutos para que tome cuerpo.","Vierte porciones en una sartén antiadherente a fuego medio-bajo.","Voltea cuando aparezcan burbujas o los bordes estén firmes y cocina el otro lado."],
dessert:["Comprueba en la receta si el postre se cocina al horno o en una olla; prepara el equipo adecuado antes de mezclar los ingredientes.","Mezcla los ingredientes en el orden indicado hasta obtener una preparación homogénea.","Cocina al horno o a fuego suave hasta que cuaje o alcance la textura deseada.","Deja enfriar y refrigera si la receta lo requiere antes de servir."],
steam:["Prepara los ingredientes y corta las verduras en piezas de tamaño similar.","Coloca en una vaporera o cesta sobre agua hirviendo, sin que los alimentos toquen el agua.","Cocina tapado hasta que estén tiernos y la proteína completamente cocida.","Sirve caliente con el acompañamiento tradicional."],
stir:["Ten todos los ingredientes cortados y listos antes de encender el fuego.","Calienta un wok o sartén amplia y saltea primero la proteína hasta que esté cocida; retírala si hace falta.","Saltea las verduras a fuego alto para que queden tiernas pero no deshechas.","Devuelve todo a la sartén, añade el arroz o la salsa y mezcla hasta que esté bien caliente."],
taco:["Prepara el relleno: cocina la proteína o las verduras con cebolla, ajo y condimentos.","Calienta las tortillas en una sartén seca hasta que estén flexibles.","Rellena cada tortilla y añade los ingredientes frescos y la salsa correspondiente.","Sirve de inmediato con limón y acompañamientos."],
plate:["Prepara cada componente por separado, respetando sus tiempos de cocción.","Cocina las legumbres o cereales hasta que estén tiernos y prepara la proteína completamente.","Dora o cocina los acompañamientos y prepara una salsa sencilla si corresponde.","Sirve cada componente en el plato, manteniendo su presentación tradicional."],
mash:["Pela y corta los ingredientes principales en trozos similares.","Cuécelos en agua hasta que estén muy tiernos y se puedan aplastar fácilmente.","Escurre, reserva un poco del líquido y machaca hasta obtener la textura deseada.","Acompaña con el sofrito o guarnición tradicional y sirve caliente."]
};
const recipeSpecificSteps={
"paella-valenciana":["Prepara el pollo y el conejo en trozos, corta las judías verdes y ralla los tomates. Ten a mano el garrofón, el arroz, el pimentón, el azafrán, el aceite, el agua y la sal.","Calienta el aceite en una paellera amplia. Dora bien el pollo y el conejo por todos sus lados. Añade las judías verdes y sofríelas; aparta un momento del fuego para incorporar el pimentón sin quemarlo y agrega enseguida el tomate rallado.","Cuando el tomate esté sofrito, vierte el agua. Añade el garrofón y la sal y cuece a fuego medio para que se cocinen las carnes y se forme un caldo sabroso. Mantén el nivel de líquido y deja que reduzca hasta la proporción adecuada para el arroz.","Añade el azafrán y distribuye el arroz de manera uniforme. Cocina sin remover: unos 5 minutos a fuego fuerte, 5 a fuego medio y termina a fuego suave durante 5–8 minutos, hasta que el arroz esté tierno y el líquido se haya absorbido.","Retira del fuego y deja reposar 5 minutos antes de servir. La paella debe quedar seca, con el grano suelto; no la remuevas durante la cocción."],
"risotto-champinones":["Limpia los champiñones con un paño húmedo y córtalos en láminas. Pica la cebolla y el ajo. Mantén el caldo caliente en una olla aparte; el risotto necesita añadirlo poco a poco.","Derrite una cucharada de mantequilla o calienta aceite en una olla a fuego medio. Dora los champiñones 4–5 minutos hasta que suelten el agua y tomen color. Retíralos. En la misma olla cocina la cebolla 3 minutos y añade el ajo 30 segundos.","Incorpora el arroz y remueve 1–2 minutos hasta que los bordes se vean ligeramente translúcidos. Añade un cucharón de caldo caliente y remueve con frecuencia hasta que casi se absorba.","Continúa añadiendo caldo de cucharón en cucharón, removiendo y esperando a que se absorba antes de añadir más. Cocina unos 18–20 minutos; el arroz debe quedar cremoso y al dente, no seco ni convertido en sopa.","Devuelve los champiñones, añade el queso rallado y mezcla fuera del fuego. Ajusta sal y pimienta. Deja reposar 1 minuto y sirve inmediatamente."],
"carbonara":["Corta el guanciale en tiras. Ralla el pecorino romano y mezcla la mayor parte con las yemas de huevo y abundante pimienta negra hasta formar una crema espesa.","Pon agua abundante a hervir y añade sal con moderación. Cuece la pasta hasta que quede al dente; reserva una taza del agua de cocción antes de escurrir.","Dora el guanciale en una sartén a fuego medio hasta que esté crujiente y haya soltado su grasa. Apaga el fuego y deja que la sartén pierda parte del calor; reserva la grasa en la sartén.","Pasa la pasta caliente a la sartén y mezcla para impregnarla. Añade un poco de agua de cocción y, fuera del fuego, incorpora la crema de yemas y pecorino mientras remueves rápidamente.","Ajusta la textura con pequeñas cantidades de agua de cocción hasta obtener una salsa cremosa, sin cuajar el huevo. Sirve enseguida con el resto del pecorino y pimienta."],
"pizza-margarita":["Para dos pizzas medianas, mezcla la levadura seca con el agua tibia (no caliente) y deja reposar 5 minutos. Añade la harina y la sal; mezcla y amasa 8–10 minutos hasta obtener una masa lisa. Incorpora el aceite al final.","Cubre la masa y deja fermentar hasta que aumente claramente de volumen, aproximadamente 60–90 minutos según la temperatura. Divide en dos bolas y deja reposar 15 minutos.","Estira cada bola con las manos sobre una superficie ligeramente enharinada, conservando un borde algo más grueso. Extiende una capa fina de tomate triturado y reparte la mozzarella bien escurrida.","Precalienta el horno a su temperatura máxima (idealmente 250 °C o más) con una bandeja o piedra dentro. Hornea cada pizza 7–12 minutos, hasta que el borde esté dorado y el queso fundido.","Al salir del horno, añade hojas de albahaca fresca y un hilo de aceite de oliva. Deja reposar un minuto, corta y sirve."],
"croquetas-pollo":["Desmenuza o pica muy fino el pollo ya cocido. Derrite la mantequilla en una cazuela a fuego medio, añade la harina y cocina 2 minutos removiendo para que pierda el sabor a crudo sin dorarse.","Vierte la leche poco a poco, batiendo para evitar grumos. Cocina a fuego medio-bajo, removiendo continuamente, hasta obtener una bechamel muy espesa. Añade el pollo, sal y una pizca de nuez moscada; mezcla.","Extiende la masa en una fuente, cúbrela a contacto y refrigera al menos 3 horas, hasta que esté firme. Forma croquetas del mismo tamaño.","Prepara tres platos: harina, huevos batidos y pan rallado. Pasa cada croqueta primero por harina, después por huevo y finalmente por pan rallado. Refrigera 15–20 minutos para fijar el rebozado.","Calienta aceite abundante a 170–175 °C y fríe las croquetas por tandas hasta que estén doradas. Escurre sobre una rejilla o papel absorbente y deja reposar un minuto antes de servir."],
"pierogi-carne":["Prepara primero el relleno: pica finamente la cebolla y sofríela con un poco de aceite hasta que esté transparente. Añade la carne molida, deshaz los grumos y cocina hasta que no quede ninguna parte rosada y alcance 71 °C en el centro. Sazona y deja enfriar por completo; un relleno frío facilita el formado.","Mezcla la harina con el huevo y la sal. Añade agua tibia poco a poco (aproximadamente 150 ml, quizá algo más o menos) y amasa 8–10 minutos, hasta obtener una masa lisa, elástica y no pegajosa. Tápala y déjala reposar 20–30 minutos.","Divide la masa en dos y mantén cubierta la parte que no uses. Estira la otra muy fina, de unos 2 mm, sobre una superficie ligeramente enharinada. Corta círculos de 7–8 cm; vuelve a estirar los recortes.","Pon una cucharadita de relleno frío en el centro de cada círculo. Humedece apenas el borde con agua, dobla en media luna y presiona firmemente para sellar; comprueba que no quede aire ni relleno en la unión.","Cuece los pierogi por tandas en abundante agua con sal a hervor suave. Cuando floten, déjalos 2–3 minutos más y retíralos con espumadera. Abre uno para comprobar que la masa está cocida y sirve calientes; puedes acompañarlos con cebolla dorada, preparada aparte."],
"bigos":["Pon las setas secas en un cuenco, cúbrelas con agua caliente y déjalas hidratar 20–30 minutos. Escúrrelas, reserva el líquido colado y pícalas. Si el chucrut está demasiado ácido, enjuágalo brevemente y escúrrelo; después córtalo un poco. Corta también la col blanca fresca en tiras finas.","Corta el cerdo en cubos y la salchicha ahumada en rodajas. Calienta el aceite en una olla pesada y dora el cerdo por tandas. Añade la cebolla picada y cocina 4 minutos; incorpora la salchicha y deja que tome color.","Agrega la col fresca, el chucrut, el tomate, las setas, las ciruelas pasas y las hojas de laurel. Vierte parte del líquido de las setas y un poco de agua hasta que el fondo quede húmedo; mezcla y lleva a hervor suave.","Tapa parcialmente y cocina a fuego muy bajo unas 3 horas, removiendo de vez en cuando y añadiendo agua si se seca. La carne debe quedar tierna y ambas coles muy suaves; el guiso debe ser espeso, no caldoso.","Retira el laurel, prueba y ajusta sal y pimienta. Si puedes, deja reposar y recalienta antes de servir: el bigos gana sabor después de reposar."],
"zurek":["Calienta el caldo en una olla. Añade el ajo y la cebolla picados junto con la mejorana y cocina a hervor suave 10 minutos para perfumarlo.","Incorpora la salchicha blanca polaca y cocina suavemente 15–20 minutos, hasta que esté completamente cocida. Retírala, córtala en rodajas y resérvala caliente.","Remueve bien el zakwas de centeno para repartir la harina fermentada y viértelo poco a poco en el caldo, mezclando. Cocina a fuego bajo 5–10 minutos; evita un hervor fuerte para que la sopa no pierda su textura.","Cuece los huevos aparte hasta que estén duros, enfría, pela y corta por la mitad. Ajusta la sopa con sal y pimienta después de probarla, porque el caldo y la salchicha ya pueden aportar sal.","Sirve el żurek caliente con las rodajas de salchicha blanca y medio huevo en cada cuenco."],
"placki-ziemniaczane":["Pela las patatas y la cebolla. Rállalas finamente y coloca la mezcla en un paño limpio; exprime el exceso de líquido para que las tortitas no queden aguadas.","Mezcla la patata y la cebolla ralladas con los huevos, la harina y una pizca de sal. La masa debe quedar húmeda pero no líquida.","Calienta una capa fina de aceite en una sartén a fuego medio. Coloca cucharadas de masa y aplánalas formando tortitas de ½ cm de grosor.","Fríe 3–4 minutos por lado, regulando el fuego para que se doren sin quemarse y la patata se cocine por dentro. Retira cuando estén crujientes y bien hechas.","Escurre sobre papel y sirve calientes, por ejemplo con yogur natural o crema agria si está disponible."],
"ceviche":["Utiliza pescado vendido expresamente para consumo en crudo y que haya recibido el tratamiento de congelación exigido por las recomendaciones sanitarias. Mantenlo refrigerado hasta prepararlo. El zumo de lima no destruye de forma fiable los parásitos ni las bacterias.","Corta el pescado en cubos pequeños con utensilios limpios. Corta la cebolla roja en plumas finas, pica el ají y el cilantro y exprime las limas justo antes de mezclar.","Coloca el pescado en un recipiente frío y no reactivo. Añade sal y el ají; mezcla y vierte el zumo de lima. Mantén refrigerado y marina brevemente, sabiendo que el cítrico modifica la textura pero no vuelve seguro un pescado que no lo era.","Incorpora la cebolla roja y el cilantro. Prueba y ajusta la sal. Mantén el ceviche refrigerado hasta el momento de servir y no lo dejes a temperatura ambiente.","Sirve inmediatamente en platos fríos. No guardes sobrantes durante mucho tiempo ni ofrezcas pescado crudo a personas embarazadas, niños pequeños, mayores o inmunodeprimidas."],
"lomo-saltado":["Corta la carne de res en tiras finas contra la fibra. Corta la patata en bastones, el tomate en gajos y la cebolla en plumas gruesas; pica el ajo y el cilantro. Seca la carne antes de cocinar.","Fríe las patatas en parte del aceite caliente hasta que estén doradas y tiernas; escúrrelas. Para reducir aceite, también puedes hornearlas, aunque la textura será distinta.","Calienta una sartén o wok hasta que esté muy caliente. Añade una cucharada de aceite y saltea la carne en tandas pequeñas para dorarla rápidamente; sazona con sal y retírala a un plato.","En la misma sartén añade un poco de aceite y saltea el ajo, la cebolla y el tomate 1–2 minutos, manteniéndolos firmes. Devuelve la carne y agrega la salsa de soja y el vinagre; mezcla a fuego alto unos segundos.","Incorpora las patatas y el cilantro al final para que no se deshagan. Sirve de inmediato con el arroz caliente."],
"ajiaco":["Pon el pollo en una olla con agua o caldo, cebolla y ajo. Lleva a hervor suave y retira la espuma de la superficie.","Añade las patatas más firmes primero y cocina a fuego medio-bajo. Incorpora las variedades que se deshacen después para que espesen el caldo; añade las mazorcas en trozos.","Cocina hasta que el pollo alcance 74 °C en el centro y las patatas estén muy blandas. Retira el pollo, desmenúzalo y vuelve a incorporarlo.","Remueve algunas patatas contra el borde de la olla para espesar el caldo. Ajusta sal y cocina unos minutos más hasta obtener una sopa espesa, no un puré.","Sirve caliente con los acompañamientos tradicionales disponibles, como crema, alcaparras y aguacate, aparte para que cada persona los añada."],
"sancocho":["Corta el pollo en piezas, pela y trocea la patata, la yuca y el plátano en porciones grandes. Divide la mazorca en trozos y pica la cebolla.","Coloca el pollo y la cebolla en una olla grande con agua suficiente para cubrir. Lleva a hervor suave y retira la espuma que aparezca.","Añade primero la yuca y el plátano, que necesitan más tiempo; incorpora después la patata y el maíz según su tamaño. Mantén un hervor suave y tapa parcialmente.","Cocina hasta que el pollo alcance 74 °C en el centro y los tubérculos se atraviesen fácilmente con un tenedor. Retira cualquier hueso suelto y ajusta la sal.","Deja reposar 5 minutos y sirve con caldo y piezas de pollo y tubérculos en cada plato."],
"patacones":["Pela los plátanos verdes y córtalos en trozos gruesos de 3–4 cm. Calienta aceite a fuego medio, suficiente para cubrirlos parcialmente.","Fríe los trozos 3–4 minutos por lado hasta que estén amarillos y blandos, sin dorarlos demasiado. Retira y deja escurrir un momento.","Aplasta cada trozo entre dos superficies planas hasta formar discos de aproximadamente 1 cm. Hazlo mientras aún estén calientes, pero sin quemarte.","Vuelve a freír los discos a fuego medio-alto hasta que queden dorados y crujientes por ambos lados. Retira y escurre.","Machaca el ajo con una pizca de sal y mézclalo con unas cucharadas de agua; pincela ligeramente los patacones si deseas ese sabor. Sirve calientes."],
"arroz-leche":["Lava brevemente el arroz. Ponlo en una cazuela con agua suficiente para cubrirlo, una pizca de sal, la corteza de limón y la canela en rama. Cocina a fuego bajo hasta que el agua casi se absorba.","Calienta la leche aparte sin dejar que hierva con fuerza. Añade una parte al arroz y continúa cocinando lentamente, removiendo con frecuencia para que no se pegue.","Cuando el arroz absorba la leche y espese, incorpora más leche caliente poco a poco. Mantén un hervor muy suave hasta que el grano esté tierno y la mezcla cremosa; puede tardar 35–50 minutos según el arroz.","Cuando el arroz esté tierno, añade el azúcar y la mantequilla. Remueve hasta que se disuelvan y retira la canela y la corteza de limón.","Reparte en cuencos y deja templar. Sirve tibio o frío; al enfriarse espesará, por lo que puedes añadir un poco de leche antes de servir si lo prefieres más cremoso."],
"flan-huevo":["Precalienta el horno a 160 °C. Prepara una fuente profunda para baño María y calienta agua aparte.","Para el caramelo, derrite azúcar en una sartén pequeña a fuego medio sin remover constantemente; mueve la sartén cuando se funda y tome color ámbar. Vierte con cuidado en el molde y cubre la base.","Bate los huevos con la leche y el azúcar restante solo hasta integrar, evitando incorporar demasiada espuma. Pasa la mezcla por un colador al molde caramelizado.","Coloca el molde dentro de la fuente y vierte agua caliente hasta llegar aproximadamente a la mitad de su altura. Hornea 45–60 minutos, hasta que los bordes estén cuajados y el centro tiemble ligeramente.","Retira el molde del baño María, deja enfriar y refrigera al menos 4 horas. Pasa un cuchillo fino por el borde y desmolda sobre un plato para que caiga el caramelo."]
};
Object.assign(recipeSpecificSteps,{
"fabada-asturiana":["Pon las fabes en remojo en abundante agua fría durante 10–12 horas. Escúrrelas. Si el lacón está muy salado, desálalo previamente según las indicaciones del producto.","Coloca las fabes en una olla y cúbrelas con agua fría. Añade chorizo, morcilla, lacón, panceta, cebolla, ajo y laurel. Lleva lentamente a ebullición y retira la espuma.","Cocina a fuego muy suave, sin remover con cuchara, durante unas 2–3 horas o hasta que las fabes estén tiernas. Si necesitan más líquido, añade pequeñas cantidades de agua fría; mueve la olla suavemente para que el caldo ligue.","Añade el azafrán hacia el final. Prueba antes de salar, porque el compango aporta sal. Retira la cebolla y el ajo si lo prefieres.","Deja reposar 10 minutos. Sirve las fabes calientes con las carnes troceadas y el caldo ligado."],
"patatas-riojana":["Pela las patatas y córtalas chascándolas en trozos medianos. Corta el chorizo en rodajas, la cebolla en dados, el pimiento verde en tiras y el pimiento rojo seco en trozos; pica el ajo y el perejil.","Calienta aceite de oliva en una cazuela. Sofríe la cebolla y los pimientos a fuego medio-bajo hasta que se ablanden. Añade el ajo y cocina unos segundos.","Retira un momento la cazuela del fuego, incorpora el pimentón y remueve para que no se queme. Añade el chorizo y las patatas chascadas; mezcla para impregnarlas.","Cubre casi por completo con caldo caliente, añade el laurel y cocina 25–30 minutos a fuego suave. Incorpora la guindilla durante los últimos 5 minutos si deseas un punto picante.","Maja o mezcla el perejil con una pizca de sal y un poco de ajo si se desea, incorpóralo al guiso. Comprueba que las patatas estén tiernas, ajusta la sal con prudencia y sirve caliente."],
"pollo-chilindron":["Corta el pollo en piezas, seca la piel y sazona ligeramente. Corta los pimientos en tiras, la cebolla en plumas, pica el ajo y trocea los tomates. Corta el jamón serrano en tiras.","Dora el pollo por tandas en una cazuela con aceite de oliva caliente. Retíralo cuando esté bien dorado por fuera; terminará de cocinarse en la salsa.","En la misma cazuela sofríe la cebolla y los pimientos. Añade el ajo y el jamón serrano y cocina un minuto; incorpora el tomate y deja que reduzca.","Vierte el vino blanco y deja que hierva unos minutos para evaporar el alcohol. Devuelve el pollo con sus jugos, tapa y cocina a fuego bajo 20–30 minutos, hasta que esté completamente hecho.","Comprueba que el pollo alcance 74 °C en la parte más gruesa. Destapa y reduce la salsa si está demasiado líquida. Prueba antes de añadir más sal, porque el jamón ya aporta sazón."],
"merluza-verde":["Seca los lomos de merluza y sazónalos ligeramente. Pica finamente el ajo y el perejil. Disuelve la harina en un poco de caldo frío para evitar grumos.","Calienta el aceite de oliva en una cazuela amplia y sofríe el ajo a fuego bajo durante 20–30 segundos, sin dejar que se dore.","Añade la harina disuelta y remueve. Vierte poco a poco el resto del caldo de pescado, removiendo hasta obtener una salsa ligera; incorpora la mitad del perejil.","Coloca la merluza en una sola capa dentro de la salsa. Cocina a fuego suave unos 3–4 minutos por lado, según el grosor, moviendo la cazuela con cuidado para ligar la salsa.","Retira cuando el pescado esté opaco y se separe en lascas. Añade el perejil restante, prueba la sal y sirve enseguida. No prolongues la cocción porque la merluza se seca."],
"salmorejo":["Lava los tomates, retira el pedúnculo y trocéalos. Pela el ajo, retira el germen si quieres un sabor más suave y corta el pan en dados.","Tritura los tomates con el ajo, el vinagre de Jerez y la sal hasta obtener un puré. Añade el pan y deja reposar unos minutos para que se empape con el jugo del tomate.","Tritura de nuevo y vierte el aceite de oliva en hilo fino mientras bates para emulsionar. Debe quedar una crema espesa, lisa y homogénea.","Prueba y ajusta la sal y el vinagre. Pasa por un colador fino si buscas una textura más sedosa y refrigera tapado al menos una hora.","Cuece los huevos hasta que estén duros, enfríalos, pélalos y pícalos. Sirve el salmorejo bien frío con el huevo y el jamón serrano picados por encima."],
"lasana-carne":["Pica cebolla y ajo. Sofríelos en aceite de oliva a fuego medio hasta que estén transparentes. Añade la carne molida, deshaz los grumos y cocina hasta que se dore. Incorpora el tomate y reduce 20–25 minutos hasta lograr un ragú espeso.","Para la bechamel, derrite mantequilla, añade harina y cocina 1–2 minutos removiendo. Incorpora leche poco a poco, batiendo para evitar grumos; cocina hasta que cubra el dorso de una cuchara.","Comprueba si las láminas requieren precocción según el paquete. En una fuente alterna ragú, pasta y bechamel; termina con bechamel y queso.","Hornea a 180 °C durante 30–40 minutos, hasta que burbujee y la superficie esté dorada. Si se dora demasiado pronto, cubre flojamente con aluminio.","Deja reposar 15 minutos antes de cortar para que las capas se asienten y no se desarmen."],
"gnocchi-patata":["Cuece las patatas enteras con piel hasta que un cuchillo entre sin resistencia. Escurre, pela en caliente y pásalas por un prensapatatas; extiende el puré para que pierda vapor.","Cuando esté templado, añade el huevo y la harina poco a poco. Mezcla solo lo necesario para formar una masa suave; si la trabajas demasiado, los ñoquis quedarán duros.","Divide la masa, forma cilindros de unos 2 cm y corta piezas de 2 cm. Pásalas por un tenedor o una tabla para ñoquis si quieres marcarles surcos; espolvorea ligeramente con harina para que no se peguen.","Para la salsa, pela o ralla los tomates y pica el ajo. Calienta el aceite en una sartén, sofríe el ajo unos 20–30 segundos sin dejar que se dore y añade el tomate. Sala y cocina destapado a fuego medio-bajo durante 15–20 minutos, removiendo, hasta que se reduzca y tenga textura de salsa. Si queda demasiado espesa, añade un poco de agua.","Hierve abundante agua con sal y cocina los ñoquis por tandas. Cuando suban a la superficie, espera unos 30 segundos y retíralos con una espumadera. Pásalos directamente a la sartén con la salsa, mezcla con cuidado durante un minuto y sirve con el queso rallado."],
"minestrone":["Pica cebolla, ajo y zanahoria en dados pequeños; corta el calabacín algo mayor para que no se deshaga. Enjuaga y escurre las alubias cocidas.","Sofríe cebolla y zanahoria 5 minutos en aceite. Añade ajo y tomate y cocina hasta que el tomate pierda el sabor crudo.","Incorpora las verduras firmes y el caldo. Cocina a hervor suave 10–12 minutos; añade después calabacín y alubias.","Agrega la pasta pequeña y cocina el tiempo indicado en el paquete. Si la sopa espesa demasiado, añade caldo caliente.","Ajusta sal y pimienta. Sirve con aceite de oliva y queso si están incluidos; las verduras deben conservar su forma."],
"moussaka":["Corta las berenjenas en rodajas de 1 cm, espolvorea con sal y deja reposar 20 minutos. Sécalas y ásalas con un poco de aceite a 220 °C hasta que estén tiernas. Cuece las rodajas de patata 5–7 minutos y escúrrelas.","Para el ragú, sofríe la cebolla en aceite. Añade el cordero molido, sazona con pimienta negra y dóralo; incorpora el ajo, el tomate, el vino tinto, el orégano, la canela y el laurel. Si el tomate está muy ácido, añade el azúcar indicado. Cocina a fuego bajo hasta que la salsa espese y el alcohol se evapore. Retira el laurel.","Prepara la bechamel: derrite la mantequilla, incorpora la harina y cocina un minuto. Añade la leche poco a poco sin dejar de batir hasta que espese. Retira del fuego, incorpora el parmesano, una pizca de nuez moscada y las yemas o huevos batidos, mezclando rápido para que no cuajen.","En una fuente aceitada coloca una capa de patata, una de berenjena y el ragú de carne. Cubre con el resto de berenjena y extiende la bechamel por encima.","Hornea a 180 °C durante 40–45 minutos, hasta que la superficie esté dorada y el centro burbujee. Deja reposar al menos 20 minutos antes de cortar para que las capas se asienten."],
"falafel":["Usa garbanzos secos remojados 12–18 horas y muy bien escurridos; los garbanzos cocidos de lata tienen demasiada humedad para esta textura tradicional.","Procesa garbanzos, cebolla, ajo y perejil en pulsos cortos. Añade la sal y mezcla. La preparación debe quedar granulada y cohesionarse al apretarla, no convertirse en puré liso.","Refrigera 30–60 minutos. Forma bolas o discos compactos del mismo tamaño; vuelve a enfriar si se desmoronan.","Fríe pocas piezas por tanda en aceite a 170–175 °C durante 3–4 minutos, girándolas hasta dorar. Evita que el exterior se oscurezca antes de calentarse el centro.","Escurre sobre rejilla y sirve caliente."],
"butter-chicken":["Corta el pollo en trozos regulares. Mézclalo con yogur, parte del ajo y jengibre, garam masala, comino, chile, pimienta negra y sal. Marina en refrigeración al menos 30 minutos.","Dora el pollo por tandas en una sartén caliente con aceite vegetal. No llenes la sartén para que se dore en vez de soltar agua. Retira y reserva; terminará de cocinarse en la salsa.","Sofríe la cebolla en la misma sartén hasta que esté blanda. Añade el ajo y el jengibre restantes, el comino y el garam masala; remueve 30 segundos. Incorpora el tomate concentrado y cocina unos minutos.","Añade un poco de agua y cocina la salsa 8–10 minutos. Tritúrala si deseas una textura lisa. Devuelve el pollo y cocina a fuego suave hasta que alcance 74 °C en el centro.","Incorpora la mantequilla y la nata al final, a fuego bajo, sin dejar que hierva con fuerza. Ajusta sal y sirve con arroz basmati; el arroz debe prepararse como acompañamiento y no mezclarse en la salsa."],
"dal-tadka":["Enjuaga las lentejas y cuécelas en agua a hervor suave hasta que estén tiernas y cremosas. Añade agua caliente si espesan demasiado; reserva.","Pica la cebolla, el tomate, el ajo y el jengibre. Calienta aceite de oliva en una sartén pequeña; añade las semillas de mostaza y espera a que empiecen a saltar.","Incorpora la cebolla y cocina hasta que se dore. Añade ajo y jengibre; remueve unos segundos. Agrega comino, cúrcuma y chile seco, y remueve brevemente sin quemar las especias.","Añade el tomate y cocina hasta que se reduzca y el aceite aparezca ligeramente en los bordes. Vierte este sofrito sobre las lentejas y mezcla.","Hierve suavemente 3–5 minutos para integrar sabores. Ajusta la sal y termina con cilantro fresco picado. La consistencia debe ser cremosa y fluida."],
"pad-thai":["Hidrata los fideos de arroz según el paquete hasta que estén flexibles pero aún firmes; escúrrelos. Mezcla en un cuenco la pasta de tamarindo, la salsa de pescado y el azúcar con 2 cucharadas de agua. Corta el pollo y la zanahoria en tiras, pica la cebolla y el ajo, y deja listos los brotes y la cebolleta.","Calienta un wok amplio a fuego alto con una cucharada de aceite. Saltea el pollo en tandas hasta que alcance 74 °C en el centro; retíralo a un plato.","Añade el resto del aceite y el ajo; cocina unos segundos. Incorpora la cebolla y la zanahoria y saltea 2 minutos. Empuja las verduras a un lado, añade los huevos batidos y remueve hasta que estén cuajados.","Agrega los fideos y la salsa de tamarindo. Saltea y mezcla con pinzas hasta que los fideos absorban la salsa y estén tiernos. Devuelve el pollo, añade los brotes de soja y la mitad de la cebolleta; mezcla 1 minuto más.","Sirve inmediatamente con cacahuetes picados, el resto de la cebolleta y gajos de lima. Prueba antes de añadir sal: la salsa de pescado ya aporta bastante." ],
"teriyaki":["Corta el pollo en piezas de grosor uniforme y sécalas. Mezcla la salsa de soja, el azúcar, el ajo picado, el zumo de limón y 2 cucharadas de agua hasta disolver el azúcar.","Calienta el aceite en una sartén a fuego medio-alto. Dora el pollo por ambos lados, sin amontonar las piezas.","Baja el fuego y vierte la mezcla de soja. Cocina suavemente, girando el pollo para glasearlo, hasta que la salsa se reduzca y el pollo alcance 74 °C en el centro.","Si la salsa se espesa antes de que el pollo esté cocido, añade una cucharada de agua y continúa a fuego suave. No dejes que el azúcar se queme.","Deja reposar dos minutos y sirve con arroz y la salsa brillante por encima."],
"bibimbap":["Cuece el arroz y mantenlo caliente. Corta zanahoria y champiñones en tiras; lava y seca la espinaca. Prepara cada verdura por separado para conservar color y textura.","Saltea zanahoria 2–3 minutos y reserva. Dora los champiñones hasta que pierdan el agua; saltea la espinaca solo hasta que se marchite. Sazona cada componente por separado.","Prepara la salsa indicada. Cocina el huevo en una sartén aparte hasta que la clara esté cuajada; si se necesita cocción completa, cuaja también la yema.","Reparte arroz en cuencos y coloca las verduras en grupos separados alrededor. Sitúa el huevo en el centro y añade la salsa en cantidad moderada.","Mezcla todos los componentes justo antes de comer para que el arroz se impregne de la salsa. Sirve caliente."],
"enchiladas":["Cuece el pollo con la mitad de la cebolla y sal en agua suave hasta que alcance 74 °C en el centro. Desmenúzalo y reserva un poco del caldo.","Hidrata los chiles guajillo sin semillas en agua caliente durante 10 minutos. Escúrrelos y tritúralos con los tomates, el ajo, el resto de la cebolla y un poco del caldo de pollo. Cocina la salsa 8–10 minutos y ajusta la sal.","Pasa las tortillas de maíz brevemente por una sartén con una película de aceite para volverlas flexibles. Rellena cada una con pollo desmenuzado y enrolla.","Coloca las enchiladas juntas en una fuente, cúbrelas con la salsa roja y el queso rallado. Hornea a 190 °C durante 10–15 minutos, hasta que estén calientes y el queso fundido.","Sirve inmediatamente, con un poco más de salsa por encima si queda. Las tortillas deben quedar jugosas, pero conservar su forma."],
"pozole":["Si utilizas maíz pozolero seco, remójalo y cuécelo según las instrucciones del producto hasta que empiece a abrirse; con maíz pozolero precocido, sigue el tiempo indicado en el envase. No uses maíz dulce de lata.","Pon el cerdo en una olla con agua, media cebolla y parte del ajo. Lleva a hervor suave, retira la espuma y cocina hasta que la carne esté tierna. Retira, desmenuza y reserva el caldo.","Retira semillas y tallos de los chiles guajillo y ancho. Hidrátalos en agua caliente 15 minutos; tritúralos con el resto del ajo, un trozo de cebolla y un poco de caldo. Cuela la salsa.","Añade al caldo el maíz pozolero cocido y la salsa de chile. Incorpora orégano y laurel; cocina a fuego bajo 30–40 minutos para integrar sabores. Devuelve el cerdo y calienta 5 minutos más.","Ajusta la sal y sirve con repollo finamente cortado, rábano en rodajas y limón. Las guarniciones se añaden en cada plato, no se cuecen en la olla."],
"bandeja-paisa":["Prepara cada componente por separado: frijoles, arroz, carne molida, plátano maduro, huevo y aguacate. La bandeja se monta al final, no se cocina todo junto.","Para los frijoles, sofríe cebolla, ajo y tomate en un poco de aceite; incorpora los frijoles cocidos con parte de su caldo, sazona con sal y cocina a fuego bajo hasta espesar.","Dora la carne molida en un poco de aceite y añade un hogao de tomate y cebolla. Sazona y cocina hasta que esté completamente hecha, jugosa y suelta.","Corta el plátano maduro en tajadas y dóralas con parte del aceite a fuego medio hasta caramelizar ambos lados. Fríe el huevo aparte con el aceite restante hasta cuajar la clara.","Sirve en una bandeja amplia con porciones separadas de arroz, frijoles, carne, tajadas, huevo y aguacate. Ajusta la sal de los componentes antes de llevar a la mesa."],
"aji-gallina":["Cuece el pollo con parte de la cebolla y el ajo a hervor suave hasta que alcance 74 °C en el centro. Desmenuza en hebras y reserva el caldo colado.","Remoja el pan en la leche y tritúralo hasta obtener una crema sin grumos.","Calienta el aceite en una sartén. Sofríe el resto de la cebolla picada hasta que esté transparente; añade el ajo restante y la pasta de ají amarillo. Cocina 2–3 minutos, removiendo, para desarrollar el aroma sin quemar el ají.","Incorpora la crema de pan y un poco del caldo reservado. Cocina a fuego bajo, removiendo, hasta espesar; añade el pollo y ajusta la textura con más caldo si queda demasiado densa. Añade sal poco a poco y prueba.","Sirve con el arroz y las patatas cocidas. La salsa debe envolver las hebras de pollo y quedar cremosa, no seca."],
"arroz-chaufa":["Utiliza arroz cocido y frío con los granos separados. Corta el pollo en dados, la zanahoria en cubitos y la cebolla en rodajas finas; separa la parte blanca y verde de la cebolleta. Bate los huevos y mide la salsa de soja antes de empezar.","Calienta un wok a fuego alto con una cucharada de aceite. Saltea el pollo en tandas hasta que esté completamente cocido y alcance 74 °C en el centro; retíralo a un plato limpio.","Añade el resto del aceite y cocina el huevo removiendo para formar trozos pequeños. Incorpora la zanahoria y la parte blanca de la cebolla y saltea 1–2 minutos.","Agrega el arroz frío, extiéndelo y deja que tome calor antes de saltear. Devuelve el pollo y añade la salsa de soja poco a poco por el borde caliente; mezcla hasta repartirla.","Incorpora la parte verde de la cebolleta y mezcla hasta que todo esté muy caliente y los granos sigan sueltos. Prueba antes de añadir sal: la salsa de soja ya aporta sazón."],
"locro":["Corta calabaza y patata en cubos medianos y pica cebolla. Si utilizas maíz o frijoles secos, deben estar remojados y cocidos previamente.","Sofríe la cebolla en aceite a fuego medio hasta transparentar. Añade calabaza y patata y remueve para impregnarlas.","Incorpora maíz y frijoles ya cocidos y cubre parcialmente con caldo caliente. Cocina a hervor suave, removiendo de vez en cuando para evitar que se pegue.","Cuando la calabaza esté muy tierna, aplasta una parte contra la pared de la olla para espesar, dejando otros trozos enteros. Ajusta el líquido para una textura cremosa.","Prueba y ajusta sal. Sirve caliente; si la receta incluye un sofrito especiado, prepáralo aparte y añade al servir."],
"ratatouille":["Corta berenjena, calabacín y pimiento en piezas similares. Sala ligeramente la berenjena y sécala tras 15 minutos para retirar humedad superficial.","Dora las verduras por separado con poco aceite y sin llenar la sartén. Retíralas cuando tengan color pero sigan firmes; así no terminan hervidas.","En la misma sartén cocina cebolla hasta ablandarla. Añade ajo y tomate y reduce 8–10 minutos hasta obtener una base concentrada.","Devuelve las verduras, mezcla con cuidado y cocina tapado a fuego bajo 10–15 minutos, hasta que estén tiernas pero mantengan su forma.","Ajusta sal, pimienta y hierbas incluidas. Deja reposar unos minutos y sirve tibio o caliente."],
"tajine-pollo":["Corta el pollo en piezas y seca la superficie. Corta la cebolla en plumas; pica el ajo y el jengibre. Enjuaga el limón encurtido, retira la pulpa y corta la piel en tiras finas.","Dora el pollo por tandas en una cazuela pesada con aceite. Retira y sofríe la cebolla a fuego medio-bajo hasta que se ablande; añade ajo y jengibre y cocina 1–2 minutos.","Incorpora la miel, las aceitunas, el azafrán y la piel del limón encurtido. Devuelve el pollo a la cazuela y vierte el caldo. Sazona con pimienta y poca sal, porque las aceitunas y el limón ya son salados.","Lleva a hervor suave, tapa y cocina a fuego bajo unos 40–50 minutos, dando vuelta al pollo una vez, hasta que alcance 74 °C en la parte más gruesa y esté tierno.","Destapa y reduce la salsa unos minutos si está muy líquida. Prueba y ajusta la sazón. Sirve caliente con cuscús o pan, ofrecidos como acompañamiento aparte."],
"biryani":["Lava el arroz basmati varias veces hasta que el agua salga casi clara y déjalo en remojo 20 minutos; escúrrelo. Mezcla el pollo con yogur, ajo, jengibre, garam masala, cúrcuma, chile, comino y sal. Marina 30 minutos en refrigeración.","Corta la cebolla en tiras finas. Calienta ghee en una olla y fríe la cebolla hasta que quede dorada; reserva una parte para terminar el plato. Añade el pollo con su marinada y dóralo ligeramente.","Añade canela, cardamomo y clavo. Cocina el pollo a fuego medio hasta que la salsa espese y el pollo esté casi hecho. Mientras tanto, cuece el arroz en agua hirviendo con sal solo hasta que esté al 70 % de cocción y escúrrelo.","Extiende el arroz sobre el pollo. Añade cilantro, menta y la cebolla reservada. Tapa herméticamente y cocina a fuego muy bajo 20–25 minutos, hasta que el pollo alcance 74 °C y el arroz esté tierno.","Apaga el fuego y deja reposar tapado 10 minutos. Separa el arroz con un tenedor sin aplastarlo y sirve caliente."],
"feijoada":["Remoja los frijoles negros secos durante la noche y escúrrelos. Si utilizas cortes de cerdo salados, desálalos previamente y no añadas sal al inicio.","Cuece los frijoles en agua limpia hasta que empiecen a ablandarse. En una sartén amplia, calienta el aceite y dora el cerdo y el chorizo por tandas.","Añade la cebolla y el ajo picados a la sartén y sofríe hasta que se ablanden. Incorpora todo a la olla de frijoles y mezcla con cuidado.","Cocina a fuego bajo hasta que los frijoles estén cremosos y las carnes tiernas, aproximadamente 1–2 horas más según el corte. Añade agua caliente si hace falta.","Aplasta una cucharada de frijoles y devuélvela a la olla para espesar el caldo. Ajusta la sal al final y sirve con arroz."],
"mangú":["Pela los plátanos verdes y córtalos en trozos grandes. Ponlos en agua fría con sal, lleva a hervor y cocina 15–20 minutos hasta que estén muy tiernos.","Reserva parte del agua y escurre. Machaca los plátanos en caliente añadiendo poco a poco agua reservada, la mantequilla y una cucharada de aceite hasta obtener un puré suave.","Si queda demasiado espeso, incorpora más líquido caliente de cucharada en cucharada. No lo batas: machaca para conservar una textura cremosa.","Corta la cebolla en plumas y cocínala a fuego medio-bajo con el resto del aceite hasta ablandarla y dorarla ligeramente. Añade el vinagre al final y deja que se evapore parte del líquido.","Sirve el mangú caliente con la cebolla y su aliño por encima. Debe quedar húmedo y suave, no líquido."]
});
export const expandedCategories=categories.map(name=>({name,emoji:({Españolas:"🇪🇸",Italianas:"🇮🇹",Griegas:"🇬🇷",Europeas:"🇪🇺",Árabes:"🧆",Asiáticas:"🥢",Mexicanas:"🇲🇽",Colombianas:"🇨🇴",Peruanas:"🇵🇪",Latinoamericanas:"🌎",Desayunos:"🍳",Postres:"🍰",Pescados:"🐟",Sopas:"🍲",Vegetarianas:"🥦"})[name]||"🍽️"}));
export const expandedIngredients=allNames.map(name=>({name,emoji:emoji[name]||"🥬"}));

Object.assign(recipeSpecificSteps,{
"gazpacho-andaluz":["Lava los tomates y el pimiento. Pela el pepino y el ajo; trocea todas las hortalizas y corta el pan duro en dados.","Coloca tomate, pepino, pimiento, ajo y pan en la batidora. Añade vinagre de Jerez, sal y parte del agua fría; tritura hasta obtener una mezcla homogénea.","Con la batidora en marcha, incorpora el aceite de oliva poco a poco para emulsionar. Añade el resto del agua hasta lograr la textura fluida que prefieras.","Prueba y ajusta sal y vinagre. Si quieres una textura muy fina, pasa el gazpacho por un colador.","Tapa y refrigera al menos 2 horas. Remueve antes de servir muy frío; los picatostes y las verduras picadas pueden ofrecerse aparte como guarnición."],
"fabada-asturiana":["Pon las fabes en remojo en abundante agua fría durante 10–12 horas. Si el lacón o la panceta están muy salados, déjalos también en remojo aparte y escúrrelos antes de cocinar.","Escurre las fabes y colócalas en una olla amplia con agua fría que las cubra unos dos dedos. Añade el lacón, la panceta, el chorizo, la cebolla, el ajo y el laurel. Lleva lentamente a hervor y retira la espuma de la superficie.","Baja el fuego y cocina muy suavemente, sin remover con cuchara, durante unas 2 horas. Mueve la olla con vaivén y añade pequeñas cantidades de agua fría si las fabes dejan de estar cubiertas. La cocción debe ser tranquila para que no se rompan.","Añade la morcilla y el azafrán infusionado en un poco de agua caliente durante los últimos 15–20 minutos. Continúa la cocción hasta que las fabes estén tiernas y cremosas y las carnes cocidas; evita que la morcilla se deshaga.","Prueba el caldo y añade sal solo si hace falta, porque el compango ya aporta bastante. Deja reposar 20–30 minutos, retira la cebolla, el ajo y el laurel, y sirve las fabes con el compango troceado."],
"patatas-riojana":["Pela las patatas y córtalas chascándolas para liberar almidón. Corta el chorizo en rodajas, el pimiento verde en tiras y pica la cebolla y el ajo. Hidrata el pimiento rojo seco en agua caliente 10 minutos, retira semillas y raspa la pulpa.","Sofríe la cebolla y el pimiento verde con el aceite a fuego medio durante 5 minutos. Añade el ajo y cocina 30 segundos; incorpora el chorizo y deja que suelte parte de su grasa.","Retira la cazuela del fuego. Añade el pimentón y la pulpa del pimiento rojo seco; incorpora la guindilla y remueve unos segundos sin quemar el pimentón. Agrega las patatas chascadas y mezcla.","Cubre apenas con el caldo caliente y añade el laurel. Cocina a hervor suave y parcialmente tapado 20–25 minutos, moviendo la cazuela ocasionalmente, hasta que las patatas estén tiernas y el caldo ligeramente ligado.","Retira el laurel y la guindilla. Ajusta la sal teniendo en cuenta el chorizo y termina con perejil picado antes de servir."],
"pollo-chilindron":["Seca el pollo y sazónalo. Corta los pimientos rojo y verde en tiras, la cebolla en plumas y pica el ajo y el tomate. Corta el jamón serrano en tiras pequeñas.","Dora el pollo por tandas en el aceite a fuego medio-alto. Retíralo; no es necesario cocinarlo por dentro todavía.","En la misma cazuela sofríe la cebolla y ambos pimientos 7–8 minutos. Añade el jamón serrano y cocina 1 minuto; incorpora el ajo 30 segundos y luego el tomate.","Vierte el vino blanco y deja reducir 2–3 minutos. Devuelve el pollo con sus jugos, tapa y cocina a fuego bajo 20–25 minutos, hasta que la salsa esté ligada.","Comprueba que el pollo alcance 74 °C en el centro. Reduce la salsa destapada si está líquida y ajusta la sal."],
"merluza-verde":["Seca la merluza y sazónala ligeramente. Pica ajo y perejil; disuelve la harina en un poco de caldo frío.","Calienta aceite a fuego bajo-medio y cocina el ajo 20–30 segundos sin dorarlo demasiado.","Añade la harina disuelta y remueve un minuto. Vierte el resto del caldo poco a poco hasta formar una salsa ligera; incorpora perejil.","Coloca la merluza en una sola capa y cocina suavemente 3–4 minutos por lado, según grosor, moviendo la sartén con cuidado.","Retira cuando el centro esté opaco y se separe en lascas (63 °C). Si la salsa espesa demasiado, añade una cucharada de caldo."],
"salmorejo":["Lava los tomates, retira el pedúnculo y trocéalos. Pela el ajo y retira el germen si quieres un sabor más suave; corta el pan.","Tritura tomate y ajo con sal y el vinagre de Jerez. Añade el pan y deja reposar 5–10 minutos para que absorba el tomate.","Tritura de nuevo y añade el aceite de oliva en hilo fino hasta emulsionar y lograr una textura espesa. Si queda demasiado denso, añade una cucharada de agua fría.","Prueba, ajusta sal y vinagre y refrigera tapado al menos una hora. Pasa por colador si deseas una textura más fina.","Cuece los huevos hasta que estén firmes, enfría, pela y pica. Corta el jamón serrano en taquitos. Sirve el salmorejo frío con huevo y jamón por encima."],
"lasana-carne":["Pica cebolla y ajo. Sofríelos en aceite de oliva a fuego medio hasta que estén transparentes. Añade la carne molida, deshaz los grumos y cocina hasta que se dore. Incorpora el tomate y reduce 20–25 minutos hasta lograr un ragú espeso.","Para la bechamel, derrite mantequilla, añade harina y cocina 1–2 minutos removiendo. Incorpora leche poco a poco, batiendo para evitar grumos; cocina hasta que cubra el dorso de una cuchara.","Comprueba si las láminas requieren precocción según el paquete. En una fuente alterna ragú, pasta y bechamel; termina con bechamel y queso.","Hornea a 180 °C durante 30–40 minutos, hasta que burbujee y la superficie esté dorada. Si se dora demasiado pronto, cubre flojamente con aluminio.","Deja reposar 15 minutos antes de cortar para que las capas se asienten y no se desarmen."],
"golabki":["Separa las hojas grandes del repollo y escáldalas en agua hirviendo unos minutos, hasta que se doblen sin romperse. Escúrrelas y recorta la parte más gruesa del nervio central.","Cuece el arroz en agua hasta que quede casi hecho; escúrrelo y deja que se enfríe. Sofríe la cebolla picada en aceite de oliva hasta que esté transparente.","Mezcla la carne molida con el arroz, la cebolla, el ajo picado, el huevo, el perejil, sal y pimienta. Reparte el relleno en porciones iguales.","Coloca una porción sobre cada hoja, dobla los laterales y enrolla firmemente. Pon los rollos con la unión hacia abajo en una cazuela, bien ajustados para que no se abran.","Cubre con tomate triturado diluido con agua o caldo. Tapa y cocina a fuego bajo 45–60 minutos, hasta que el repollo esté tierno y el centro de la carne alcance 71 °C. Sirve con la salsa."],
"falafel":["Utiliza garbanzos secos remojados 12–18 horas y bien escurridos; los garbanzos cocidos de lata dejan la mezcla demasiado húmeda.","Tritura garbanzos con cebolla, ajo y perejil en pulsos cortos. Añade la sal y mezcla. La preparación debe quedar granulosa y húmeda, no convertirse en puré.","Refrigera 30 minutos. Forma bolitas o discos pequeños y presiónalos ligeramente para que se cocinen de manera uniforme.","Fríe en aceite a 170–175 °C durante 3–4 minutos, en tandas pequeñas, hasta dorar por fuera y cocinar el centro.","Retira sobre rejilla o papel absorbente y deja que el aceite recupere temperatura entre tandas."],
"hummus":["Escurre y enjuaga los garbanzos cocidos. Reserva un poco del líquido. Pela el ajo y empieza con poca cantidad.","Tritura garbanzos, ajo, limón y sal hasta obtener una pasta gruesa; raspa las paredes del vaso.","Añade aceite y una o dos cucharadas de agua fría o líquido reservado. Tritura hasta que quede cremoso y añade más líquido poco a poco si hace falta.","Prueba y ajusta limón y sal. Si queda granuloso, continúa triturando un minuto más.","Sirve en un cuenco, forma un surco con una cuchara y termina con unas gotas de aceite."]
});

Object.assign(recipeSpecificSteps,{
"manti":["Mezcla la carne molida con la cebolla muy picada, sal y pimienta. No añadas el yogur al relleno: se utilizará como salsa. Reserva la mezcla fría mientras preparas la masa.","Pon la harina en un cuenco, añade el huevo y una pizca de sal. Incorpora agua poco a poco (aproximadamente 125 ml) y amasa 8 minutos hasta lograr una masa firme y lisa. Tapa y deja reposar 20 minutos.","Estira la masa muy fina, de unos 1–2 mm, y córtala en cuadrados de aproximadamente 4 cm. Coloca una pequeña cantidad de relleno en el centro de cada cuadrado; junta las esquinas y pellizca los bordes para formar pequeños paquetitos bien cerrados.","Cuece los manti en tandas en agua hirviendo suavemente con sal durante unos 8–10 minutos, según el tamaño, hasta que la masa esté tierna y el relleno alcance 71 °C. Remueve con cuidado al introducirlos para evitar que se peguen al fondo.","Mezcla el yogur con el ajo muy finamente rallado y una pizca de sal. Escurre los manti y sírvelos calientes con la salsa de yogur por encima."],
"albondigas-tomate":["Mezcla la carne molida con huevo, pan rallado o pan remojado, sal y pimienta. Forma albóndigas del tamaño de una nuez; no las aprietes demasiado.","Calienta una fina capa de aceite en una cazuela a fuego medio. Dora las albóndigas por tandas, girándolas para sellar varios lados. Retíralas: terminarán de cocinarse en la salsa.","En la misma cazuela sofríe cebolla picada 4 minutos. Añade ajo 30 segundos y tomate triturado; cocina 8–10 minutos hasta que la salsa pierda el sabor crudo.","Devuelve las albóndigas y sus jugos a la cazuela. Añade un chorrito de agua si la salsa está muy espesa, tapa parcialmente y cocina a fuego bajo 12–15 minutos. Gira las piezas una vez.","Comprueba que estén cocidas por dentro (71 °C en el centro). Ajusta sal y deja reposar 5 minutos. La salsa debe cubrirlas sin quedar aguada."],
"pollo-guisado-patatas":["Corta el pollo en piezas y sécalas. Pela las patatas y córtalas en trozos medianos; corta la zanahoria en rodajas y pica cebolla, tomate y ajo.","Dora el pollo en una cazuela con una cucharada de aceite a fuego medio-alto. Hazlo por tandas para que tome color y retíralo a un plato.","Baja a fuego medio. Sofríe cebolla y zanahoria 5 minutos; añade ajo 30 segundos y después el tomate. Cocina hasta que el tomate se concentre.","Devuelve el pollo, añade las patatas y cubre hasta la mitad con agua o caldo caliente. Tapa parcialmente y cocina a fuego bajo 25–30 minutos, moviendo la cazuela ocasionalmente.","Comprueba que el pollo alcance 74 °C y que las patatas se atraviesen fácilmente con un tenedor. Ajusta sal; aplasta un trocito de patata en el caldo si quieres espesarlo."],
"judias-patata-huevo":["Lava las judías verdes, retira las puntas y córtalas en trozos. Pela las patatas y córtalas en cubos de tamaño parecido para que se cocinen uniformemente.","Cuece las patatas en agua con sal durante unos 8 minutos. Añade las judías y cocina 8–10 minutos más, hasta que ambas estén tiernas pero no deshechas. Escurre y reserva un poco del agua.","Cuece los huevos aparte durante 9–10 minutos desde que el agua hierva. Enfríalos, pélalos y córtalos por la mitad.","Calienta una cucharada de aceite en una sartén pequeña. Añade ajo laminado y cocina a fuego bajo 30–40 segundos, solo hasta que perfume; no dejes que se oscurezca.","Reparte patata y judías en los platos, vierte el aceite con ajo y acompaña con huevo. Prueba y ajusta sal."],
"pasta-verduras":["Pon agua abundante a hervir, añade sal y cuece la pasta según el paquete hasta que quede al dente. Reserva media taza del agua antes de escurrir.","Mientras tanto, corta calabacín y pimiento en dados pequeños y pica cebolla. Calienta aceite en una sartén amplia a fuego medio.","Sofríe la cebolla 3 minutos. Añade el pimiento y cocina 4 minutos; incorpora el calabacín y saltea 4–5 minutos más, hasta que esté tierno pero conserve la forma.","Añade tomate picado o triturado y cocina 5 minutos para formar una salsa ligera. Sazona con sal y pimienta.","Incorpora la pasta y un poco del agua reservada. Mezcla 1 minuto hasta que la salsa se adhiera y sirve caliente."],
"crema-calabacin":["Lava los calabacines y córtalos en rodajas. Pela la patata y córtala en cubos pequeños; pica la cebolla.","Calienta una cucharada de aceite en una olla a fuego medio. Sofríe la cebolla 4 minutos hasta que esté transparente, sin dorarla demasiado.","Añade calabacín y patata y mezcla durante un minuto. Vierte caldo o agua hasta casi cubrir las verduras; lleva a hervor suave.","Tapa parcialmente y cocina 15–18 minutos, hasta que la patata se deshaga fácilmente al presionarla con un tenedor.","Retira del fuego y tritura hasta obtener una crema lisa. Incorpora leche poco a poco hasta lograr la textura deseada, ajusta sal y calienta suavemente sin hervir fuerte."],
"arroz-cubana":["Lava el arroz si la variedad lo requiere. Ponlo en una olla con agua y sal siguiendo la proporción y el tiempo del paquete; cocina tapado a fuego bajo hasta que esté tierno y deja reposar 5 minutos.","Mientras se cocina el arroz, calienta tomate triturado en una sartén pequeña con una cucharadita de aceite y una pizca de sal. Cocina 8–10 minutos a fuego bajo hasta que espese.","Calienta una sartén con una fina capa de aceite. Fríe los huevos a fuego medio; cuando la clara esté cuajada y los bordes ligeramente dorados, retíralos.","Si prefieres plátano como acompañamiento y lo tienes, dóralo en la misma sartén; es opcional y no forma parte de la preparación básica.","Sirve el arroz caliente con la salsa de tomate y el huevo recién hecho encima. La yema puede quedar líquida si así se desea."],
"tortilla-calabacin":["Lava el calabacín y córtalo en medias lunas finas. Corta la cebolla en plumas delgadas para que se ablande al mismo tiempo.","Calienta una cucharada de aceite en una sartén a fuego medio-bajo. Cocina la cebolla 4 minutos; añade el calabacín y una pizca de sal.","Cocina 8–10 minutos, removiendo de vez en cuando, hasta que el calabacín esté blando y haya evaporado buena parte del agua. Si suelta mucho líquido, escúrrelo antes de mezclarlo con el huevo.","Bate los huevos con sal e incorpora las verduras templadas. Calienta una sartén antiadherente con unas gotas de aceite y vierte la mezcla.","Cuaja a fuego bajo 3–4 minutos, hasta que los bordes estén firmes y el centro casi cuajado. Da la vuelta con un plato y cocina 1–2 minutos más, o hasta el punto deseado."],
"patatas-pobres":["Pela las patatas y córtalas en rodajas de medio centímetro. Corta la cebolla en plumas y el pimiento en tiras; lamina el ajo.","Calienta 3 cucharadas de aceite en una sartén amplia a fuego medio-bajo. Añade patatas, cebolla y pimiento con una pizca de sal; mezcla para que se impregnen.","Tapa y cocina 18–22 minutos, removiendo con cuidado cada pocos minutos. La idea es que se ablanden lentamente en el aceite, no que se frían a fuego fuerte.","Añade el ajo durante los últimos 2 minutos. Cuando las patatas se rompan fácilmente con el borde de una espátula y estén tiernas, retira el exceso de aceite.","Prueba y ajusta sal. Sirve caliente como plato sencillo o acompañamiento; no deben quedar crujientes como patatas fritas."],
"sopa-pollo-casera":["Pon el pollo en una olla con agua fría, cebolla y ajo. Lleva a hervor suave y retira la espuma que aparezca para obtener un caldo más limpio.","Añade zanahoria y patata cortadas en cubos. Mantén un hervor suave, con la olla parcialmente tapada, durante 20–25 minutos.","Comprueba que el pollo alcance 74 °C en la parte más gruesa. Retíralo, separa la carne de los huesos si los tiene y córtala o desmenúzala.","Devuelve la carne a la olla y añade caldo si hace falta. Cocina 3–5 minutos más para integrar sabores y comprueba que las verduras estén tiernas.","Ajusta sal y sirve caliente. Si se forma grasa en la superficie, retira una parte con una cuchara antes de servir."],
"arroz-verduras-casero":["Pica cebolla y tomate; corta zanahoria y pimiento en cubitos. Si los guisantes son congelados, no hace falta descongelarlos antes.","Calienta una cucharada de aceite en una cazuela. Sofríe cebolla y zanahoria 4 minutos; añade pimiento y cocina 2 minutos más. Incorpora tomate y reduce 4–5 minutos.","Añade el arroz y remueve un minuto para impregnarlo con el sofrito. Vierte caldo o agua caliente en la proporción indicada para la variedad de arroz y ajusta sal.","Incorpora los guisantes, lleva a hervor suave y cocina tapado a fuego bajo según el tiempo del paquete. No remuevas continuamente para evitar que el arroz se vuelva pastoso.","Cuando el líquido se haya absorbido y el arroz esté tierno, apaga y deja reposar tapado 5 minutos. Separa los granos con un tenedor y sirve."]
});

Object.assign(recipeSpecificSteps,{
"lentejas-caseras-verduras":["Enjuaga las lentejas y retira cualquier piedrita. Pica cebolla, ajo y tomate; corta zanahoria y patata en cubos pequeños para que se cocinen de manera uniforme.","Calienta una cucharada de aceite en una olla. Sofríe la cebolla 3–4 minutos, añade ajo 30 segundos y luego el tomate. Cocina 4 minutos hasta que se ablande.","Agrega zanahoria y lentejas y cubre con agua o caldo unos 3 cm por encima. Lleva a hervor, baja el fuego y cocina parcialmente tapado 15 minutos.","Añade la patata y continúa 15–20 minutos, hasta que lentejas y patata estén tiernas. Remueve ocasionalmente y añade agua caliente si se espesa demasiado.","Ajusta sal al final. Para espesar, aplasta unos trozos de patata y mézclalos con el caldo. Deja reposar 5 minutos."],
"pollo-sudado-colombiano":["Corta el pollo en presas y sécalas. Pica tomate, cebolla y ajo; pela las patatas y córtalas en trozos grandes. Corta la zanahoria en rodajas.","Sazona el pollo. En una olla, calienta una cucharada de aceite a fuego medio-alto y dora las piezas por ambos lados durante 3–4 minutos por lado. Retíralas.","En la misma olla sofríe cebolla 3 minutos. Añade ajo y tomate y cocina 5–7 minutos hasta obtener un hogao jugoso. Si se pega, agrega una cucharada de agua.","Devuelve el pollo a la olla, incorpora zanahoria y patatas y añade agua o caldo hasta cubrir aproximadamente la mitad de los ingredientes. Tapa y cocina a fuego bajo 25–30 minutos.","Comprueba que el pollo alcance 74 °C en la parte más gruesa y que la patata esté tierna. Ajusta sal y deja reposar unos minutos antes de servir."],
"carne-molida-papas":["Pela las patatas y córtalas en cubos pequeños. Pica cebolla, ajo y tomate. Separa la carne molida con un tenedor para que no entre en la sartén en un bloque.","Calienta una cucharada de aceite en una sartén profunda a fuego medio. Sofríe cebolla 3 minutos, añade ajo 30 segundos y luego la carne. Cocina 5–7 minutos, rompiendo los grumos, hasta que pierda el color rosado.","Añade el tomate y cocina 4 minutos hasta que suelte jugo. Incorpora las patatas, sal y pimienta; mezcla para cubrirlas con el sofrito.","Agrega medio vaso de agua, tapa y cocina a fuego bajo 12–15 minutos. Remueve a mitad de cocción y añade un poco más de agua si el fondo se seca.","Destapa y cocina 2–3 minutos para reducir el líquido. Comprueba que las patatas estén tiernas y la carne completamente cocida. Ajusta sal y sirve."],
"huevos-pericos":["Pica finamente la cebolla larga y corta los tomates en cubos pequeños. Bate los huevos en un cuenco con sal, solo hasta unir claras y yemas.","Calienta el aceite de oliva en una sartén antiadherente a fuego medio. Añade el tomate y la cebolla larga y cocina unos 5 minutos, removiendo de vez en cuando, hasta que se ablanden.","Vierte los huevos batidos sobre el sofrito. Deja que empiecen a cuajar unos segundos sin moverlos.","Remueve suavemente con una espátula para mezclar el huevo con el tomate y la cebolla. Cocina alrededor de 2 minutos, o hasta alcanzar el punto que prefieras.","Retira del fuego y sirve enseguida. La arepa o el pan tostado son acompañamientos opcionales, no ingredientes necesarios para preparar los huevos."],
"kotlet-mielony":["Pon el pan en remojo con un poco de agua durante 2 minutos y escúrrelo bien. Pica la cebolla muy fina; si prefieres un sabor suave, sofríela 3 minutos y deja que se enfríe.","Mezcla la carne molida con el huevo, el pan escurrido, la cebolla, sal y pimienta. Integra sin amasar en exceso para que los filetes no queden duros.","Divide en porciones y forma óvalos ligeramente aplanados. Pásalos por una capa fina de harina y sacude el exceso.","Calienta una fina capa de aceite en una sartén a fuego medio. Dora los filetes 3–4 minutos por lado. Baja el fuego, tapa y cocina otros 4–6 minutos, según el grosor.","Comprueba que el centro alcance 71 °C. Retira y deja reposar 2 minutos. Deben quedar dorados por fuera y completamente cocidos por dentro."],
"sopa-tomate-arroz":["Pica cebolla y ajo. Ralla los tomates o tritúralos; si usas tomate triturado preparado, revisa la sal antes de sazonar.","Calienta una cucharada de aceite en una olla a fuego medio. Sofríe la cebolla 4 minutos, añade el ajo 30 segundos y luego el tomate. Cocina 6–8 minutos hasta que pierda el sabor a crudo.","Vierte el caldo y lleva a hervor suave. Añade el arroz y cocina a fuego bajo durante el tiempo indicado en el paquete, normalmente 12–18 minutos.","Remueve de vez en cuando para evitar que el arroz se pegue. Si la sopa queda demasiado espesa, añade un poco de caldo o agua caliente; el arroz seguirá absorbiendo líquido al reposar.","Comprueba que el arroz esté tierno, ajusta sal y sirve caliente. Si preparas la sopa con antelación, añade caldo al recalentar porque el arroz seguirá absorbiendo líquido."]
});

recipeSpecificSteps["gallo-pinto"]=[
 "Si utilizas arroz recién hecho, extiéndelo en una bandeja para que pierda vapor y se seque un poco; el arroz frío del día anterior funciona especialmente bien. Escurre los frijoles cocidos y reserva unas cucharadas de su caldo. Pica finamente la cebolla y el pimiento.",
 "Calienta una sartén amplia a fuego medio con un poco de aceite. Sofríe la cebolla y el pimiento durante 4–5 minutos, removiendo, hasta que estén tiernos pero aún mantengan su forma.",
 "Añade los frijoles cocidos y mezcla con las verduras durante 2 minutos. Incorpora el arroz frío en varias tandas y separa los granos con una espátula para que se mezclen sin formar bloques.",
 "Agrega 2–3 cucharadas del caldo de los frijoles para dar color y humedad; no debe quedar caldoso. Saltea 3–5 minutos, removiendo, hasta que todo esté bien caliente. Prueba y ajusta la sal. Sirve caliente."
];
recipeSpecificSteps["miso-soup"]=[
 "Corta el tofu en cubos pequeños y la cebolleta en rodajas finas. Lava la espinaca y retira los tallos duros. Disuelve la pasta de miso en un cuenco con un poco de dashi caliente, sin añadirla todavía a la olla.",
 "Calienta el caldo en una olla a fuego medio. Cuando esté caliente, añade la cebolla y cocina suavemente 3–4 minutos, hasta que se ablande. Evita un hervor fuerte.",
 "Incorpora el tofu y cocina 2 minutos para calentarlo. Añade la espinaca y remueve solo hasta que se marchite, aproximadamente 30–60 segundos.",
 "Apaga el fuego. Incorpora la mezcla de miso disuelto y remueve hasta integrarla. No hiervas la sopa después de añadir el miso, para conservar su aroma. Prueba antes de agregar sal, porque el miso ya es salado, y sirve inmediatamente."
];


Object.assign(recipeSpecificSteps,{
"empanada-gallega":["Mezcla la harina con la levadura seca y la sal. Añade el agua tibia y el aceite de oliva poco a poco; amasa 8–10 minutos hasta obtener una masa lisa y elástica. Tapa y deja fermentar 45–60 minutos, hasta que aumente de volumen.","Pocha la cebolla y el pimiento picados en una sartén con un poco de aceite. Añade el pollo cortado en dados pequeños y cocina, removiendo, hasta que alcance 74 °C en el centro. Incorpora el tomate y cocina hasta que el relleno pierda el exceso de líquido.","Deja enfriar completamente el relleno para que no humedezca la masa. Cuece los huevos, enfría, pela y córtalos en rodajas o trozos; incorpóralos al relleno frío.","Divide la masa en dos partes. Estira una base, colócala en una bandeja y distribuye el relleno dejando un borde libre. Cubre con la segunda lámina de masa.","Sella los bordes, haz un pequeño orificio central para que salga el vapor y pinta con huevo batido. Hornea a 190 °C durante 30–40 minutos, hasta que la superficie esté dorada."],
"pollo-parmesana":[
"Precalienta el horno a 200 °C. Corta la pechuga de pollo en dos filetes de grosor uniforme, sécalos y sazónalos con sal. Prepara tres platos: uno con harina, otro con el huevo batido y otro con pan rallado.",
"Pasa cada filete primero por harina, sacude el exceso, después por huevo y finalmente por pan rallado, presionando suavemente para que quede cubierto. Dora en una sartén con el aceite caliente, unos 2 minutos por lado; terminará de cocinarse en el horno.",
"Coloca los filetes en una fuente. Reparte el tomate triturado por encima y cubre con el queso. Hornea a 200 °C durante 12–18 minutos, hasta que la parte más gruesa del pollo alcance 74 °C y el queso esté fundido.",
"Deja reposar 3 minutos y sirve caliente, acompañado de la salsa que haya quedado en la fuente."
],
"souvlaki-pollo":["Corta el pollo en cubos de unos 3 cm. Mezcla el aceite de oliva, el ajo picado, el orégano, la miel, la ralladura de limón, sal y pimienta. Incorpora el pollo, tapa y marina en refrigeración al menos 30 minutos; si puedes, 4 horas.","Ensarta el pollo en brochetas dejando un pequeño espacio entre las piezas. Desecha la marinada que haya estado en contacto con el pollo crudo o hiérvela aparte antes de usarla como salsa.","Calienta una plancha o parrilla a fuego medio-alto y engrásala ligeramente. Cocina las brochetas girándolas para dorar todos los lados.","Comprueba que el centro de las piezas alcance 74 °C; el tiempo dependerá del tamaño de los cubos y del calor de la parrilla.","Deja reposar 2 minutos y sirve con gajos de limón."],
"goulash":["Corta la carne de res en cubos de unos 3 cm. Pica la cebolla y el ajo; corta la zanahoria, la chirivía, el pimiento y la patata en trozos. Prepara el tomate, el apio y el laurel.","Calienta el aceite en una olla y sofríe la cebolla a fuego bajo hasta que esté dorada. Retira la olla del fuego, añade el pimentón dulce y remueve para que no se queme.","Incorpora la carne, el ajo, el comino, sal y pimienta. Añade agua hasta cubrir la carne, lleva a hervor y cocina tapado a fuego bajo hasta que empiece a ablandarse, aproximadamente 60–75 minutos.","Añade zanahoria, chirivía, pimiento, tomate, apio, laurel y patata. Vierte más agua caliente hasta conseguir una sopa espesa pero fluida.","Cocina a fuego suave 25–35 minutos, hasta que las verduras estén tiernas y la carne se pueda cortar fácilmente. Retira el laurel, ajusta la sal y sirve caliente."],
"quiche-verduras":[
"Precalienta el horno a 180 °C. Mezcla la harina con mantequilla fría en cubos y una pizca de sal hasta obtener migas; añade agua fría poco a poco hasta unir. Estira la masa y forra un molde, pincha la base y refrigera 15 minutos.",
"Hornea la base cubierta con papel y peso durante 12 minutos; retira el peso y hornea 5 minutos más. Mientras tanto, sofríe cebolla y espinaca hasta que pierdan humedad y deja enfriar.",
"Bate los huevos con la leche, incorpora el queso rallado y las verduras salteadas. Vierte sobre la base precocida sin llenarla hasta el borde.",
"Hornea 30–35 minutos, hasta que el centro esté cuajado y la superficie dorada. Reposa 10 minutos antes de cortar para que el relleno se asiente."
],
"fish-pie":["Pela las patatas, córtalas en trozos y cuécelas en agua con sal 15–20 minutos, hasta que estén tiernas. Escurre y machaca con una parte de la mantequilla y la leche hasta obtener un puré suave.","Calienta el resto de la leche con el laurel y una pizca de pimienta. Añade el pescado en trozos y cocina suavemente unos minutos, solo hasta que empiece a opacarse. Retira el pescado con cuidado y reserva la leche; desecha el laurel.","Derrite la mantequilla restante en una cazuela, incorpora la harina y cocina un minuto. Añade poco a poco la leche reservada y el caldo de pescado, batiendo hasta obtener una salsa cremosa. Incorpora los guisantes y el perejil.","Distribuye el pescado en una fuente para horno, vierte la salsa por encima y cubre con el puré de patata. Marca la superficie con un tenedor para que se dore.","Hornea a 200 °C durante 25–30 minutos, hasta que la superficie esté dorada y la salsa burbujee en los bordes. Deja reposar 5 minutos antes de servir."],
"manti":[
"Mezcla la harina con agua tibia, una pizca de sal y un poco de huevo si la masa lo necesita. Amasa 8 minutos, tapa y deja reposar 20 minutos. Mezcla la carne molida con cebolla muy picada, sal y pimienta.",
"Estira la masa muy fina y corta cuadrados pequeños. Coloca una pequeña porción de carne en el centro de cada uno; junta las esquinas y pellizca los bordes para sellar bien.",
"Coloca los manti en una vaporera aceitada, sin amontonarlos, y cocina al vapor 20–25 minutos, hasta que la carne alcance 71 °C en el centro. También pueden hervirse suavemente en agua, por tandas.",
"Mezcla el yogur con ajo machacado y una pizca de sal. Sirve los manti calientes cubiertos con el yogur; evita que el yogur hierva para que no se corte."
],
"shakshuka-verde":["Lava y escurre la espinaca. Corta el calabacín en medias lunas, el pimiento en dados y la cebolleta en rodajas. Pica el ajo y el chile verde; desgrana o mide los guisantes.","Calienta el aceite en una sartén amplia. Añade calabacín, pimiento, cebolleta y guisantes y cocina 5–6 minutos hasta que empiecen a ablandarse.","Incorpora ajo y chile y cocina 30 segundos. Añade la espinaca por tandas y remueve hasta que se marchite. Sazona con sal, pimienta, comino y una pizca de nuez moscada.","Distribuye las verduras y forma cuatro huecos. Casca un huevo en cada uno, tapa y cocina a fuego bajo hasta que las claras estén cuajadas. Para una cocción más segura, deja que también las yemas se afirmen.","Retira del fuego. Añade crema fresca, queso feta desmenuzado y un poco de ralladura o zumo de lima. Sirve enseguida."],
"couscous":["Pica la cebolla. Pela y corta en cubos las zanahorias y las chirivías; corta el calabacín en trozos. Escurre los garbanzos cocidos. Ralla la piel de la naranja y exprime su zumo.","Calienta el aceite en una olla y sofríe la cebolla unos 5 minutos. Añade zanahoria y chirivía y cocina otros 5 minutos, removiendo para que no se peguen.","Incorpora el calabacín, los garbanzos, el tomate triturado y el concentrado de tomate. Añade cúrcuma, jengibre, canela, pimienta y el zumo y la ralladura de naranja.","Vierte el caldo caliente, tapa y cocina a fuego suave 15–20 minutos, hasta que las verduras estén tiernas pero no deshechas. Añade el cilantro picado al final y ajusta la sal.","Pon el cuscús en un cuenco. Vierte encima el volumen de agua o caldo hirviendo indicado en el paquete, tapa 5 minutos y separa los granos con un tenedor. Sirve con las verduras y parte del caldo."],
"naan":[
"Disuelve la levadura seca en la leche tibia y deja reposar 5–10 minutos. Coloca la harina y la sal en un cuenco; añade el yogur, el aceite y la mezcla de leche con levadura.",
"Amasa 8–10 minutos hasta obtener una masa lisa, suave y ligeramente pegajosa. Tapa y deja fermentar en un lugar templado 60–75 minutos, hasta que aumente claramente de volumen.",
"Desgasifica suavemente y divide en 6 porciones. Forma bolas, cúbrelas y deja reposar 10 minutos. Estira cada una en un óvalo de unos 3–4 mm de grosor sobre una superficie ligeramente enharinada.",
"Calienta una sartén pesada a fuego alto, sin aceite. Cocina cada naan 1–2 minutos por el primer lado, hasta que aparezcan burbujas; dale la vuelta y cocina 1 minuto más, hasta que tenga manchas tostadas y el centro esté hecho.",
"Mantén los panes cubiertos con un paño limpio mientras cocinas el resto para que no se resequen. Sirve calientes."
],
"fried-rice":[
"Utiliza arroz cocido y frío, preferiblemente del día anterior; separa los granos con un tenedor. Corta la zanahoria y la cebolla en cubos pequeños y descongela los guisantes si son congelados.",
"Calienta un wok o sartén amplia a fuego alto con un poco de aceite. Añade los huevos batidos y remueve hasta que estén cuajados; retíralos a un plato limpio.",
"Saltea la cebolla y la zanahoria 2–3 minutos. Añade los guisantes y cocina hasta que estén calientes. Incorpora el arroz frío y saltea, separando los grumos, hasta que esté muy caliente.",
"Devuelve el huevo a la sartén, mezcla y ajusta sal. Sirve enseguida; no uses arroz cocido que haya permanecido a temperatura ambiente durante horas."
],
"dumplings":[
"Pica muy fino el cerdo, el repollo, la cebolla y el ajo. Mezcla el relleno con sal y pimienta hasta que quede uniforme. Mantén el relleno refrigerado mientras preparas las obleas.",
"Mezcla la harina con agua tibia y una pizca de sal; amasa hasta formar una masa lisa y deja reposar 20 minutos. Estira fina y corta círculos, o utiliza obleas preparadas.",
"Pon una cucharadita de relleno en cada círculo. Humedece el borde, pliega y presiona firmemente para sellar. No llenes demasiado para evitar que se abran.",
"Coloca los dumplings en una sartén con un poco de aceite y dóralos por la base. Añade agua hasta cubrir apenas el fondo, tapa y cocina al vapor 6–8 minutos, hasta que el cerdo alcance 71 °C. Destapa y deja evaporar el agua."
],
"teriyaki":[
"Corta el pollo en tiras o cubos uniformes y seca la superficie. Prepara una salsa mezclando salsa de soja, ajo picado, un poco de agua y limón; si no hay azúcar en la lista, no añadas una cantidad obligatoria.",
"Calienta una sartén a fuego medio-alto con una cucharadita de aceite. Dora el pollo en una sola capa por ambos lados; trabaja en tandas si es necesario.",
"Vierte la mezcla de soja y ajo. Baja a fuego medio y cocina, volteando el pollo, hasta que alcance 74 °C en el centro y la salsa se reduzca ligeramente y lo cubra.",
"Sirve el pollo con arroz cocido. Añade unas gotas de limón al final si deseas más acidez y utiliza la salsa de la sartén como acompañamiento."
],
"bibimbap":[
"Prepara el arroz y mantenlo caliente. Corta la zanahoria y los champiñones en tiras; lava la espinaca y escúrrela bien.",
"Saltea por separado la zanahoria y los champiñones en una sartén con unas gotas de aceite hasta que estén tiernos. Cocina la espinaca brevemente y escúrrela para que no moje el cuenco.",
"Fríe los huevos en una sartén limpia hasta que las claras estén cuajadas. Si prefieres una cocción completa, tapa la sartén unos segundos para cuajar también la yema.",
"Reparte el arroz en cuencos y coloca encima, en secciones, zanahoria, espinaca y champiñones. Corona con el huevo y sirve caliente; mezcla justo antes de comer."
],
"kimchi-pancake":["Pica el kimchi bien fermentado en trozos pequeños y reserva un poco de su salmuera. Corta la cebolleta en rodajas diagonales.","Mezcla la harina de trigo y la harina de arroz. Añade kimchi, salmuera, cebolleta, azúcar y huevo batido; incorpora agua fría hasta obtener una masa fluida con trozos de kimchi bien repartidos.","Calienta una sartén antiadherente con una parte del aceite vegetal. Vierte la mitad de la masa y extiéndela en una capa fina para formar una tortita grande.","Cocina a fuego medio hasta que la base esté dorada y crujiente, unos 3–5 minutos. Añade un poco más de aceite por los bordes, voltea con cuidado y cocina el otro lado hasta que también quede crujiente. Repite con el resto de la masa.","Mezcla salsa de soja, vinagre de arroz, aceite de sésamo y semillas de sésamo para preparar una salsa de acompañamiento. Corta las tortitas en porciones y sirve inmediatamente."],
"pho":["Parte la cebolla por la mitad y corta el jengibre a lo largo. Tuéstalos en una sartén seca hasta que presenten zonas oscuras. Tuesta también el anís estrellado y la canela durante 30–60 segundos para liberar su aroma.","Coloca el pollo en una olla con el caldo, la cebolla, el jengibre y las especias. Lleva a hervor suave, retira la espuma y cocina parcialmente tapado hasta que el pollo esté hecho y alcance 74 °C en la parte más gruesa.","Retira el pollo, cuela el caldo y vuelve a ponerlo a fuego bajo. Desmenuza la carne y sazona el caldo con salsa de pescado y sal. Mantén caliente sin reducirlo en exceso.","Prepara los fideos de arroz según las instrucciones del paquete; escúrrelos y reparte en cuatro cuencos. Coloca encima el pollo desmenuzado y los brotes de soja.","Vierte el caldo muy caliente sobre cada cuenco. Termina con cilantro y lima; sirve inmediatamente."],
"spring-rolls":[
"Cocina el pollo en agua o a la plancha hasta que alcance 74 °C en el centro. Déjalo enfriar y córtalo en tiras finas. Corta la zanahoria y el pepino en bastones y lava y seca la lechuga.",
"Hidrata una hoja de papel de arroz en agua tibia unos segundos, hasta que esté flexible. Colócala sobre una superficie limpia ligeramente húmeda.",
"Pon una hoja de lechuga, pollo, zanahoria y pepino en el tercio inferior. Dobla los laterales hacia dentro y enrolla firmemente sin romper el papel. Repite con el resto.",
"Sirve los rollitos frescos inmediatamente o mantenlos cubiertos con un paño húmedo en refrigeración por poco tiempo. No los dejes a temperatura ambiente."
],
"tacos-pollo":[
"Corta el pollo en tiras finas y sazona con sal y pimienta. Pica el tomate y la cebolla; corta el limón en gajos. Si el maíz está en mazorcas, desgrana o cocina los granos.",
"Calienta una sartén con un poco de aceite y cocina el pollo por tandas hasta que alcance 74 °C en el centro. Retira a un plato limpio y deja reposar 2 minutos.",
"Calienta las tortillas de maíz en una sartén seca unos 20–30 segundos por lado, manteniéndolas envueltas en un paño para que sigan flexibles.",
"Rellena las tortillas con pollo, tomate, cebolla y maíz. Termina con zumo de limón y sirve enseguida."
],
"chilaquiles":["Corta las tortillas de maíz en triángulos y fríelos por tandas en aceite vegetal caliente hasta que estén dorados y crujientes. Escurre sobre papel absorbente. También puedes usar totopos ya preparados.","Para la salsa, hierve los tomates y los chiles guajillo limpios en agua hasta que estén tiernos. Escúrrelos reservando un poco del agua de cocción y tritúralos con ajo y un cuarto de cebolla hasta obtener una salsa lisa.","Calienta una cucharada de aceite en una cazuela, vierte la salsa colada y añade el epazote y sal. Cocina a hervor suave unos 5 minutos para que espese y pierda el sabor a crudo.","Fríe los huevos en una sartén aparte. Coloca los totopos en platos y báñalos con la salsa caliente justo antes de servir, para que conserven parte de su textura.","Termina con crema ácida, queso fresco desmoronado y cebolla fileteada. Sirve un huevo frito por porción y ofrece los frijoles negros refritos como acompañamiento."],
"pico-gallo":[
"Lava y seca los tomates. Retira el exceso de semillas si tienen mucho líquido y córtalos en cubos pequeños.",
"Pica la cebolla muy fina y el perejil. Exprime el limón y reserva el zumo.",
"Mezcla tomate, cebolla y perejil en un cuenco. Añade zumo de limón, sal y pimienta y remueve.",
"Deja reposar 5–10 minutos en refrigeración para integrar los sabores. Sirve fresco y escurrido si ha soltado demasiado líquido."
],
"arepa-rellena":["Coloca la harina de maíz precocida en un cuenco y añade la sal. Incorpora el agua poco a poco mientras mezclas con la mano hasta formar una masa suave, húmeda y sin grietas. Deja reposar 5 minutos.","Divide la masa en porciones iguales y forma bolas. Aplana cada una en un disco de aproximadamente 1,5 cm de grosor. Abre con cuidado un bolsillo o corta por la mitad después de cocinar, según el tipo de arepa que prefieras.","Calienta una plancha o sartén a fuego medio-bajo y engrasa ligeramente con mantequilla. Cocina las arepas 5–7 minutos por lado, hasta que se forme una corteza dorada y estén cocidas por dentro.","Abre las arepas aún calientes y rellena con queso blanco rallado o en láminas. Si el queso no se funde con el calor residual, vuelve a ponerlas en la sartén tapadas 1–2 minutos.","Deja reposar un minuto y sirve calientes. No uses harina de trigo: la arepa se prepara con harina de maíz precocida."],
"pabellon":["Si usas caraotas secas, remójalas durante la noche y cuécelas en agua hasta que estén tiernas; reserva parte del caldo. Cocina el arroz por separado hasta que quede suelto.","Para la carne mechada, cuece la carne en agua o caldo con parte de la cebolla hasta que esté muy tierna. Retírala, reserva una taza del caldo y desmenúzala en hebras finas.","Pica el resto de la cebolla, el pimiento rojo y el ajo. Sofríelos en aceite vegetal; añade la carne desmechada, el tomate triturado, comino, orégano, salsa inglesa y un poco del caldo reservado. Cocina hasta que quede jugosa pero no aguada.","Calienta las caraotas con su caldo y ajusta la sal. Pela los plátanos maduros, córtalos en tajadas largas y fríelos en aceite hasta que estén dorados por ambos lados.","Sirve en una bandeja o plato amplio el arroz blanco, las caraotas negras, la carne mechada y las tajadas de plátano, manteniendo cada preparación separada."],
"hallacas":[
"Prepara el guiso con pollo y cerdo cortados pequeños, tomate, cebolla y ajo picados. Cocina las carnes completamente en el sofrito y deja enfriar el relleno antes de montar.",
"Mezcla la harina de maíz precocida con agua tibia, sal y un poco de aceite hasta obtener una masa flexible. Amasa hasta que no tenga grietas y divide en porciones.",
"Extiende cada porción sobre una hoja de plátano limpia y aceitada. Coloca el guiso en el centro, dobla la hoja formando un paquete y ata con hilo de cocina.",
"Hierve las hallacas en abundante agua durante 45–60 minutos, según el tamaño. Comprueba que el centro esté muy caliente y las carnes completamente cocidas; deja escurrir antes de abrir."
],
"asado-empanadas":[
"Prepara el relleno: sofríe cebolla picada en aceite hasta que esté transparente. Añade la carne molida, sal y pimienta y cocina hasta que esté completamente hecha. Deja enfriar y mezcla con huevo duro picado si así lo indica la cantidad de huevos de la receta.",
"Mezcla la harina con agua, una pizca de sal y aceite o grasa hasta formar una masa lisa. Amasa brevemente, tapa y deja reposar 20 minutos.",
"Estira la masa y corta discos. Coloca una cucharada de relleno frío en cada uno, humedece el borde, dobla y sella con repulgue o presionando con un tenedor.",
"Hornea a 200 °C durante 18–25 minutos, hasta que estén doradas. Deja reposar unos minutos antes de servir para que el relleno no queme."
],
"jerk-chicken":[
"Seca el pollo y haz pequeños cortes superficiales para que el aliño se adhiera. Pica el ajo y la cebolla; mezcla con zumo de limón, sal y pimienta. Frota el pollo por todas partes y refrigera al menos 30 minutos.",
"Precalienta el horno a 200 °C. Coloca el pollo en una fuente, con la piel hacia arriba si la tiene, y añade la cebolla y el ajo del marinado alrededor. Desecha el líquido que haya tocado pollo crudo o hiérvelo completamente antes de usarlo como salsa.",
"Hornea, dando la vuelta si son piezas sin piel, hasta que el centro alcance 74 °C. El tiempo depende del tamaño de las piezas; las piezas con hueso pueden necesitar 35–45 minutos.",
"Deja reposar 5 minutos y sirve con los jugos de cocción. Ajusta el limón al final si deseas más frescura."
],
"pancakes":[
"Mezcla la harina con una pizca de sal. En otro cuenco bate la leche con los huevos y la mantequilla derretida ya tibia; incorpora los líquidos a la harina sin batir en exceso.",
"Deja reposar la masa 5–10 minutos. Si queda demasiado espesa, añade un poco de leche; debe caer de la cuchara en una cinta gruesa.",
"Calienta una sartén antiadherente a fuego medio-bajo y engrasa ligeramente. Vierte pequeñas porciones de masa y cocina hasta que aparezcan burbujas y los bordes se vean firmes.",
"Voltea y cocina 1–2 minutos más, hasta que el centro esté hecho. Repite con el resto de la masa y sirve calientes."
],
"chili":[
"Pica la cebolla y el ajo. Calienta una olla con un poco de aceite y sofríe la cebolla 4 minutos; añade el ajo y cocina 30 segundos.",
"Incorpora la carne molida y cocina, separándola con una cuchara, hasta que esté dorada y completamente hecha. Añade el tomate y mezcla.",
"Agrega los frijoles cocidos escurridos y un poco de agua. Cocina destapado a fuego bajo 20–25 minutos, removiendo para que no se pegue y hasta que espese.",
"Prueba y ajusta sal y pimienta. Sirve caliente; si queda demasiado espeso, añade un poco de agua y cocina unos minutos más."
],
"banana-bread":[
"Precalienta el horno a 175 °C y engrasa un molde de pan. Machaca los plátanos maduros con un tenedor hasta obtener un puré; derrite la mantequilla y deja que se temple.",
"Bate los huevos con la leche y la mantequilla. Incorpora el plátano machacado. Añade la harina tamizada y mezcla solo hasta que desaparezca la harina seca; no batas en exceso.",
"Vierte la masa en el molde y alisa la superficie. Hornea 45–55 minutos, hasta que al insertar un palillo en el centro salga sin masa cruda.",
"Deja reposar 10 minutos en el molde, desmolda y enfría sobre una rejilla antes de cortar."
],
"salmon-horno":[
"Precalienta el horno a 200 °C. Corta la patata y la zanahoria en rodajas finas o bastones pequeños para que se cocinen en un tiempo parecido. Seca los filetes de salmón.",
"Mezcla las verduras con aceite, sal y pimienta y extiéndelas en una bandeja. Hornea 15–20 minutos, hasta que empiecen a ablandarse.",
"Coloca el salmón sobre las verduras, añade limón y hornea 10–14 minutos según el grosor, hasta que el pescado esté opaco y se separe en lascas. Evita sobrecocerlo.",
"Sirve el salmón con las verduras asadas y unas gotas de limón. Mantén refrigerado el pescado hasta el momento de cocinar."
],
"sopa-calabaza":[
"Pela la calabaza y retira semillas y fibras. Córtala en cubos; pica la cebolla y el ajo.",
"Sofríe la cebolla en una olla con aceite 4 minutos. Añade el ajo 30 segundos e incorpora la calabaza; remueve 2 minutos.",
"Cubre con agua o caldo y cocina a hervor suave 18–22 minutos, hasta que la calabaza esté muy tierna. Tritura con cuidado hasta obtener una crema lisa.",
"Añade la leche poco a poco, calienta a fuego bajo sin hervir con fuerza y ajusta sal y pimienta. Sirve caliente."
],
"ensalada-quinoa":[
"Enjuaga la quinoa bajo el grifo y cuécela en agua siguiendo la proporción del paquete, normalmente dos partes de agua por una de quinoa, hasta que se abra el germen. Escurre si queda líquido y deja enfriar.",
"Lava y corta el tomate y el pepino en cubos. Corta el aguacate justo antes de mezclar para que no se oxide.",
"Mezcla la quinoa fría con tomate, pepino y aguacate. Aliña con zumo de limón, aceite de oliva, sal y pimienta.",
"Refrigera 10 minutos para servir fresca. Remueve suavemente antes de llevar a la mesa."
],
"brownies":[
"Precalienta el horno a 175 °C y forra un molde cuadrado con papel de horno. Derrite la mantequilla y el chocolate juntos a fuego muy bajo o en intervalos cortos; deja templar.",
"Bate los huevos con el azúcar hasta integrar, sin necesidad de montar mucho. Incorpora la mezcla de chocolate y mantequilla.",
"Añade la harina tamizada y mezcla solo hasta que no queden restos secos. Vierte en el molde y alisa la superficie.",
"Hornea 20–28 minutos: los bordes deben estar firmes y el centro ligeramente húmedo, pero sin masa líquida. Deja enfriar completamente antes de cortar."
]
});


Object.assign(recipeSpecificSteps,{
"schnitzel":["Coloca los filetes de pollo entre dos hojas de papel de cocina y aplánalos hasta un grosor uniforme de aproximadamente 1 cm. Sazona ambos lados con sal y pimienta.","Prepara tres platos: harina, huevos batidos y pan rallado. Pasa cada filete primero por harina, sacude el exceso, después por huevo y finalmente por pan rallado, cubriendo toda la superficie.","Calienta en una sartén amplia una mezcla de aceite y mantequilla suficiente para cubrir generosamente el fondo. Cuando esté caliente, coloca los filetes sin amontonarlos.","Fríe 3–4 minutos por lado, regulando el fuego para que el empanado quede dorado sin quemarse. Comprueba que el centro del pollo alcance 74 °C.","Escurre sobre papel o rejilla y sirve enseguida con gajos de limón. El pan rallado y el huevo son parte esencial del empanado, no ingredientes opcionales."],
"milanesa":[
"Seca las pechugas y aplánalas entre dos hojas de papel hasta un grosor uniforme. Sazona con sal, pimienta y unas gotas de limón.",
"Prepara tres platos: harina, huevos batidos y pan rallado. Pasa cada filete por harina, luego huevo y finalmente pan rallado, presionando para que quede bien cubierto.",
"Calienta una capa de aceite en una sartén a fuego medio. Fríe las milanesas por tandas 3–4 minutos por lado, hasta que el rebozado esté dorado y el pollo completamente cocido.",
"Comprueba 74 °C en el centro del filete, escurre y sirve con limón. No reutilices utensilios que hayan tocado pollo crudo."
],
"pupusas":[
"Mezcla la harina de maíz precocida con agua tibia y una pizca de sal, añadiendo el agua poco a poco hasta obtener una masa suave que no se agriete. Deja reposar 5 minutos.",
"Mezcla el queso rallado con los frijoles cocidos y machacados para preparar el relleno. Divide la masa en bolas y cubre las manos con un poco de agua para evitar que se pegue.",
"Abre cada bola formando un disco grueso, coloca una cucharada de relleno en el centro y cierra la masa alrededor. Aplana con cuidado hasta formar una tortita de 1 cm, sellando cualquier grieta.",
"Calienta una plancha o sartén a fuego medio y cocina las pupusas 4–5 minutos por lado, hasta que estén doradas y el queso del interior se haya fundido. Sirve calientes."
],
"pao-queijo":[
"Precalienta el horno a 190 °C y forra una bandeja con papel de horno. Calienta la leche con una pizca de sal hasta que esté a punto de hervir; retira del fuego.",
"Coloca el almidón de tapioca en un cuenco resistente al calor. Vierte la leche caliente poco a poco mientras mezclas; deja templar hasta que puedas tocar la masa sin quemarte.",
"Incorpora los huevos uno a uno y después el queso rallado. Mezcla hasta obtener una masa pegajosa y homogénea; si está demasiado blanda, refrigera 15 minutos.",
"Con las manos ligeramente húmedas forma bolas pequeñas y colócalas separadas en la bandeja. Hornea 18–25 minutos, hasta que se inflen y estén ligeramente doradas. Sirve tibias."
],
"miso-soup":["Pon el wakame seco en un cuenco con agua fría durante 5–10 minutos, hasta que se hidrate. Escurre y corta el tofu en cubos pequeños; corta la cebolleta en rodajas finas.","Prepara el dashi: calienta el agua con el sobre o concentrado de dashi siguiendo las indicaciones del producto. Si utilizas dashi ya preparado, caliéntalo en una olla sin dejar que hierva con fuerza.","Añade el tofu y el wakame al caldo y calienta suavemente 1–2 minutos, hasta que estén calientes.","Retira la olla del fuego. Disuelve la pasta de miso en un cucharón de caldo caliente dentro de un cuenco y devuelve la mezcla a la olla. No hiervas la sopa después de añadir el miso.","Reparte en cuencos y termina con cebolleta picada. Prueba antes de añadir sal: el miso y el dashi pueden aportar suficiente sazón."],
"gallo-pinto":[
"Usa arroz blanco ya cocido y frío, y frijoles ya cocidos y escurridos. Pica la cebolla y el pimiento en cubos pequeños; ten todo preparado antes de encender el fuego.",
"Calienta el aceite en una sartén amplia a fuego medio. Sofríe la cebolla y el pimiento durante 4–5 minutos, hasta que estén tiernos.",
"Incorpora los frijoles con una o dos cucharadas de su líquido y mezcla con cuidado durante 2 minutos. Añade el arroz frío y separa los granos con una espátula para que se impregnen sin hacerse puré.",
"Saltea 4–5 minutos hasta que todo esté bien caliente. Prueba y ajusta sal; el gallo pinto debe quedar suelto y húmedo, no caldoso. Sirve caliente."
],
"ajiaco":[
"Coloca las pechugas en una olla grande con 2 litros de agua, la cebolla larga, los ajos y sal. Lleva a ebullición, retira la espuma y cocina a fuego medio-bajo 25 minutos, hasta que el pollo esté hecho.",
"Saca el pollo, deja que se temple y desmenúzalo. Mantén el caldo en la olla y añade la papa sabanera y la papa pastusa en rodajas, la papa criolla entera y la mazorca cortada en trozos. Cocina a hervor suave 25–30 minutos, removiendo ocasionalmente para que la papa criolla espese el caldo.",
"Agrega las guascas y cocina 5–8 minutos más. Devuelve el pollo desmenuzado a la olla y calienta 2 minutos. Si el caldo se reduce demasiado, añade agua caliente poco a poco.",
"Sirve caliente. Ofrece la crema de leche, las alcaparras y el aguacate por separado para que cada persona los añada a su gusto."
],
"sancocho":[
"Pon los muslos de pollo en una olla grande con el caldo, la cebolla larga, el ajo y la mitad del cilantro. Lleva a ebullición, retira la espuma y cocina a fuego medio 15 minutos.",
"Añade la mazorca en trozos y el plátano verde en rodajas gruesas. Cocina 10 minutos; incorpora después la yuca y las patatas en trozos grandes.",
"Continúa la cocción a hervor suave durante 20–25 minutos, hasta que las verduras estén tiernas y el pollo completamente cocido. Retira la espuma si aparece y añade agua caliente si hace falta mantener las piezas cubiertas.",
"Prueba y ajusta la sal. Añade el cilantro restante picado, apaga el fuego y deja reposar 5 minutos. Sirve cada porción con pollo, mazorca, yuca, plátano y patata."
],
"mac-cheese":[
"Pon una olla con abundante agua a hervir. Añade sal y cuece la pasta hasta que quede un minuto menos que el tiempo indicado en el paquete. Reserva una taza del agua y escurre.",
"En una olla aparte derrite la mantequilla a fuego medio. Añade la harina y remueve 1–2 minutos para cocinarla sin dorarla. Vierte la leche poco a poco, batiendo para evitar grumos.",
"Cocina la bechamel 4–6 minutos, removiendo, hasta que espese y cubra ligeramente la cuchara. Retira del fuego y añade el queso rallado en tandas, mezclando hasta fundir.",
"Incorpora la pasta y mezcla. Añade un poco del agua reservada si la salsa queda demasiado espesa. Prueba, ajusta sal y pimienta y sirve caliente."
]
});

Object.assign(recipeSpecificSteps,{
"ratatouille":[
"Lava la berenjena, el calabacín, los tomates y el pimiento. Corta la berenjena y el calabacín en rodajas o medias lunas de grosor parecido; corta los tomates en dados, el pimiento en tiras y la cebolla en plumas. Pica el ajo.",
"Calienta una cucharada de aceite de oliva en una cazuela amplia. Dora la berenjena por tandas durante 3–4 minutos y retírala; añade un poco más de aceite si hace falta. Repite con el calabacín para que las verduras se doren en vez de cocerse amontonadas.",
"En la misma cazuela sofríe la cebolla y el pimiento 5–6 minutos. Añade el ajo y remueve 30 segundos. Incorpora el tomate y cocina 8–10 minutos, hasta que suelte el líquido y se forme una salsa espesa.",
"Devuelve la berenjena y el calabacín a la cazuela. Mezcla con cuidado, tapa parcialmente y cocina a fuego bajo 15–20 minutos, removiendo suavemente una o dos veces, hasta que todas las verduras estén tiernas pero mantengan su forma.",
"Prueba y ajusta la sal y la pimienta. Deja reposar 5 minutos antes de servir. La ratatouille debe quedar jugosa y con las verduras reconocibles, no convertida en puré."
]
});
Object.assign(recipeSpecificSteps,{
"kotlet-mielony":[
"Pon el pan en remojo con un poco de agua durante 2 minutos y escúrrelo bien. Pica la cebolla muy fina; si prefieres un sabor suave, sofríela 3 minutos y deja que se enfríe.",
"Mezcla la carne molida con el huevo, el pan escurrido, la cebolla, sal y pimienta. Integra sin amasar en exceso para que los filetes no queden duros.",
"Divide en porciones y forma óvalos ligeramente aplanados. Pásalos por una capa fina de harina si deseas una superficie uniforme; sacude el exceso.",
"Calienta una fina capa de aceite en una sartén a fuego medio. Dora los filetes 3–4 minutos por lado. Baja el fuego, tapa y cocina otros 4–6 minutos, según el grosor.",
"Comprueba que el centro alcance 71 °C. Retira y deja reposar 2 minutos. Deben quedar dorados por fuera y completamente cocidos por dentro."
],
"manti":[
"Mezcla la harina con el huevo, agua tibia y una pizca de sal. Amasa 8 minutos, tapa y deja reposar 20 minutos. Mezcla la carne molida con la cebolla muy picada, sal y pimienta.",
"Estira la masa muy fina y corta cuadrados pequeños. Coloca una pequeña porción de carne en el centro de cada uno; junta las esquinas y pellizca los bordes para sellar bien.",
"Coloca los manti en una vaporera aceitada, sin amontonarlos, y cocina al vapor 20–25 minutos, hasta que la carne alcance 71 °C en el centro. También pueden hervirse suavemente en agua, por tandas.",
"Mezcla el yogur con el ajo machacado y una pizca de sal. Sirve los manti calientes cubiertos con el yogur; evita que el yogur hierva para que no se corte."
],
"pad-thai":[
"Hidrata los tallarines de arroz según el paquete hasta que estén flexibles pero firmes; escúrrelos. Corta el pollo y las verduras en tiras y deja preparada la salsa antes de encender el wok.",
"Saltea el pollo en un wok muy caliente con aceite, en tandas, hasta que esté completamente cocido. Retíralo si el wok es pequeño para evitar que hierva en su jugo.",
"Añade un poco de aceite y cocina el huevo removiendo hasta cuajarlo. Incorpora la zanahoria y la cebolla y saltea brevemente para conservar su textura.",
"Añade los tallarines y la salsa preparada. Voltea y mezcla para impregnarlos sin romperlos; devuelve el pollo y calienta todo junto.",
"Sirve enseguida. Los fideos deben quedar flexibles y ligeramente húmedos, no apelmazados."
],
"pasta-verduras":[
"Pon agua abundante a hervir, añade sal y cuece la pasta según el paquete hasta que quede al dente. Reserva media taza del agua antes de escurrir.",
"Mientras tanto, corta el calabacín y el pimiento en dados pequeños y pica la cebolla. Calienta aceite en una sartén amplia a fuego medio.",
"Sofríe la cebolla 3 minutos. Añade el pimiento y cocina 4 minutos; incorpora el calabacín y saltea 4–5 minutos más, hasta que esté tierno pero conserve la forma.",
"Añade el tomate picado o triturado y cocina 5 minutos para formar una salsa ligera. Sazona con sal y pimienta.",
"Incorpora la pasta y un poco del agua reservada. Mezcla 1 minuto hasta que la salsa se adhiera y sirve caliente."
],
"ajiaco":[
"Coloca las pechugas en una olla grande con 2 litros de agua, la cebolla larga, el ajo y sal. Lleva a ebullición, retira la espuma y cocina a fuego medio-bajo 25 minutos, hasta que el pollo esté completamente cocido.",
"Saca el pollo, deja que se temple y desmenúzalo. Mantén el caldo en la olla y añade la papa sabanera y la papa pastusa en rodajas, la papa criolla entera y la mazorca cortada en trozos. Cocina a hervor suave 25–30 minutos, hasta que las papas estén tiernas y la criolla empiece a espesar el caldo.",
"Agrega las guascas y cocina 5–8 minutos más. Devuelve el pollo desmenuzado a la olla y calienta 2 minutos. Si el caldo se reduce demasiado, añade agua caliente poco a poco.",
"Sirve caliente. Ofrece la crema de leche, las alcaparras y el aguacate por separado para que cada persona los añada a su gusto."
],
"sancocho":[
"Pon los muslos de pollo en una olla grande con el caldo, la cebolla larga, el ajo y la mitad del cilantro. Lleva a ebullición, retira la espuma y cocina a fuego medio 15 minutos.",
"Añade la mazorca en trozos y el plátano verde en rodajas gruesas. Cocina 10 minutos; incorpora después la yuca y las patatas en trozos grandes.",
"Continúa la cocción a hervor suave durante 20–25 minutos, hasta que las verduras estén tiernas y el pollo completamente cocido. Añade agua caliente si hace falta mantener las piezas parcialmente cubiertas.",
"Prueba y ajusta la sal. Añade el cilantro restante picado, apaga el fuego y deja reposar 5 minutos. Sirve cada porción con pollo, mazorca, yuca, plátano y patata."
],
"bandeja-paisa":[
"Prepara cada componente por separado: frijoles, arroz, carne molida, plátano maduro, huevo y aguacate. La bandeja se monta al final, no se cocina todo junto.",
"Para los frijoles, sofríe cebolla, ajo y tomate; incorpora los frijoles cocidos con parte de su caldo y cocina a fuego bajo hasta espesar.",
"Dora la carne molida y añade un hogao de tomate y cebolla. Cocina hasta que esté completamente hecha, jugosa y suelta.",
"Corta el plátano maduro en tajadas y dóralas a fuego medio hasta caramelizar ambos lados. Fríe el huevo aparte hasta cuajar la clara.",
"Sirve en una bandeja amplia con porciones separadas de arroz, frijoles, carne, tajadas, huevo y aguacate."
]
});
Object.assign(recipeSpecificSteps,{
"bruschetta":[
"Corta el pan en rebanadas de 1–1,5 cm. Tuéstalas en una sartén seca o en el horno a 200 °C hasta que estén doradas por fuera y aún ligeramente tiernas en el centro.",
"Lava los tomates, retira la parte dura y córtalos en dados pequeños. Pica el ajo muy fino.",
"Mezcla el tomate con aceite de oliva y una pizca de sal. Déjalo reposar 5 minutos para que suelte un poco de jugo.",
"Frota ligeramente una cara del pan tostado con el ajo. Reparte encima el tomate aliñado y sirve de inmediato para que el pan no se ablande."
],
"tzatziki":[
"Lava el pepino y rállalo con un rallador grueso. Colócalo en un paño limpio y exprime bien para retirar el exceso de agua.",
"Pica o machaca el ajo hasta dejarlo muy fino. Exprime el limón y reserva el zumo.",
"Mezcla el yogur con el pepino escurrido, el ajo, el zumo de limón, aceite de oliva, sal y pimienta hasta integrar.",
"Refrigera 20–30 minutos para que se mezclen los sabores. Remueve y prueba antes de servir frío."
],
"crepes":[
"Coloca la harina en un bol. Añade los huevos y la mitad de la leche; bate hasta obtener una mezcla lisa sin grumos.",
"Incorpora el resto de la leche y la mantequilla derretida y mezcla. La masa debe quedar fluida, similar a una nata ligera.",
"Deja reposar la masa 15–20 minutos. Si se espesa demasiado, añade una cucharada de leche y vuelve a mezclar.",
"Calienta una sartén antiadherente a fuego medio y engrasa ligeramente con mantequilla. Vierte un cucharón pequeño y gira la sartén para cubrir el fondo con una capa fina.",
"Cocina 45–60 segundos, hasta que los bordes se despeguen; voltea y cocina 20–30 segundos más. Repite con el resto de la masa."
]
});
const recipeAmountOverrides={
  "gazpacho-andaluz": {
    "Tomate": "1 kg",
    "Pepino": "1 unidad mediana",
    "Pimiento": "1 verde italiano",
    "Ajo": "1–2 dientes",
    "Pan": "50 g de pan duro",
    "Aceite de oliva": "30 ml",
    "Vinagre de Jerez": "30 ml",
    "Agua": "250 ml",
    "Sal": "5 g"
  },
  "souvlaki-pollo": {
    "Pollo": "700 g de pechuga o contramuslo sin piel",
    "Aceite de oliva": "6 cucharadas",
    "Ajo": "4 dientes",
    "Orégano": "2 cucharaditas",
    "Miel": "1 cucharadita",
    "Limón": "1 grande (ralladura y zumo)",
    "Sal": "1½ cucharaditas",
    "Pimienta negra": "½ cucharadita"
  },
  "schnitzel": {
    "Pollo": "4 filetes (600–700 g)",
    "Huevos": "2 unidades",
    "Harina": "100 g",
    "Pan rallado": "150 g",
    "Limón": "1 mediano, en gajos",
    "Aceite vegetal": "100 ml aprox.",
    "Mantequilla": "40 g",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto"
  },
  "tajine-pollo": {
    "Pollo": "4 muslos o piernas (aprox. 1 kg)",
    "Cebolla": "1 mediana",
    "Ajo": "2 dientes",
    "Jengibre": "3 cm fresco",
    "Miel": "2 cucharadas",
    "Azafrán": "1 pizca de hebras, opcional",
    "Aceitunas": "150 g sin hueso",
    "Limón encurtido": "1 limón encurtido mediano",
    "Caldo": "200 ml",
    "Aceite vegetal": "2 cucharadas",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto"
  },
  "pierogi-carne": {
    "Harina": "350 g",
    "Carne molida": "400 g",
    "Cebolla": "1 mediana",
    "Huevos": "1 huevo para la masa",
    "Aceite de oliva": "1 cucharada",
    "Sal": "al gusto"
  },
  "dumplings": {
    "Harina": "300 g",
    "Cerdo": "300 g de carne molida",
    "Repollo": "200 g finamente picado",
    "Cebolla": "½ mediana",
    "Ajo": "2 dientes",
    "Aceite de oliva": "1 cucharada",
    "Sal": "½ cucharadita",
    "Pimienta negra": "¼ cucharadita"
  },
  "teriyaki": {
    "Pollo": "500 g en trozos",
    "Arroz": "300 g en crudo",
    "Ajo": "2 dientes",
    "Limón": "½ unidad (zumo)",
    "Salsa de soja": "4 cucharadas",
    "Aceite de oliva": "1 cucharada",
    "Azúcar": "2 cucharadas"
  },
  "tacos-pollo": {
    "Limón": "1 unidad (en gajos)"
  },
  "ceviche": {
    "Pescado blanco": "500 g de pescado apto para consumo en crudo y previamente congelado según las recomendaciones sanitarias",
    "Lima": "8–10 unidades (aprox. 200–250 ml de zumo)",
    "Cebolla roja": "1 mediana",
    "Ají": "1 pequeño, al gusto",
    "Cilantro": "½ manojo",
    "Sal": "al gusto"
  },
  "milanesa": {
    "Limón": "1 unidad (en gajos)"
  },
  "jerk-chicken": {
    "Limón": "1 unidad (zumo)"
  },
  "salmon-horno": {
    "Limón": "1 unidad (zumo y rodajas)"
  },
  "ensalada-quinoa": {
    "Aguacate": "1 unidad mediana",
    "Limón": "1 unidad (zumo)"
  },
  "minestrone": {
    "Ajo": "2 dientes",
    "Queso": "40 g rallado"
  },
  "moussaka": {
    "Carne de cordero molida": "400 g",
    "Berenjena": "2 medianas (aprox. 600 g)",
    "Patata": "275 g",
    "Tomate": "200 g triturado",
    "Cebolla": "½ grande",
    "Ajo": "1 diente",
    "Aceite de oliva": "3 cucharadas",
    "Vino tinto": "100 ml",
    "Orégano": "1½ cucharaditas",
    "Canela en polvo": "1 cucharadita",
    "Laurel": "1 hoja",
    "Azúcar": "¼ cucharada, opcional",
    "Mantequilla": "20 g",
    "Harina": "20 g",
    "Leche": "225 ml",
    "Queso parmesano": "20 g",
    "Huevos": "1 huevo pequeño",
    "Nuez moscada": "1 pizca",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto"
  },
  "manti": {
    "Harina": "300 g",
    "Carne molida": "300 g de ternera o cordero",
    "Cebolla": "1 mediana, muy picada",
    "Huevos": "1 huevo para la masa",
    "Yogur": "200 g natural sin azúcar",
    "Ajo": "2 dientes",
    "Sal": "al gusto",
    "Pimienta negra": "½ cucharadita"
  },
  "butter-chicken": {
    "Pollo": "600 g de pechuga o contramuslo",
    "Yogur": "100 g natural",
    "Tomate concentrado": "100 g",
    "Cebolla": "1 mediana",
    "Ajo": "3 dientes",
    "Jengibre": "1 cucharadita rallado",
    "Mantequilla": "20 g",
    "Nata": "250 ml",
    "Garam masala": "1 cucharada",
    "Comino": "1 cucharadita",
    "Chile en polvo": "½ cucharadita",
    "Aceite vegetal": "1 cucharada",
    "Sal": "1 cucharadita",
    "Pimienta negra": "¼ cucharadita"
  },
  "enchiladas": {
    "Pollo": "500 g",
    "Tomate": "4 medianos",
    "Cebolla": "1 mediana",
    "Ajo": "2 dientes",
    "Chile guajillo": "4 unidades sin semillas",
    "Queso": "150 g rallado",
    "Tortillas de maíz": "12 unidades",
    "Aceite de oliva": "1 cucharada",
    "Sal": "al gusto"
  },
  "bandeja-paisa": {
    "Frijoles": "400 g cocidos",
    "Arroz": "300 g en crudo",
    "Carne molida": "400 g",
    "Huevos": "4 unidades",
    "Plátano": "2 maduros",
    "Tomate": "2 medianos",
    "Cebolla": "1 mediana",
    "Ajo": "2 dientes",
    "Aguacate": "1 mediano",
    "Aceite de oliva": "4 cucharadas en total",
    "Sal": "al gusto"
  },
  "ajiaco": {
    "Mazorca de maíz": "1 unidad (250–300 g)",
    "Aguacate": "1 mediano"
  },
  "sancocho": {
    "Plátano verde": "1 unidad (250–300 g)",
    "Mazorca de maíz": "1 unidad (250–300 g)"
  },
  "aji-gallina": {
    "Pollo": "600 g de pechuga",
    "Leche": "250 ml",
    "Pan": "100 g sin corteza",
    "Ajo": "2 dientes",
    "Cebolla": "1 mediana",
    "Ají amarillo": "3 cucharadas de pasta",
    "Aceite vegetal": "2 cucharadas",
    "Arroz": "300 g en crudo",
    "Patata": "2 medianas (350 g)",
    "Sal": "al gusto"
  },
  "hallacas": {
    "Ajo": "2 dientes"
  },
  "tzatziki": {
    "Limón": "1 cucharada de zumo"
  },
  "hummus": {
    "Limón": "2 cucharadas de zumo"
  },
  "pico-gallo": {
    "Limón": "1 cucharada de zumo"
  },
  "pad-thai": {
    "Fideos de arroz": "250 g",
    "Pollo": "300 g en tiras",
    "Huevos": "2 unidades",
    "Zanahoria": "1 mediana en juliana",
    "Cebolla": "½ mediana",
    "Ajo": "2 dientes",
    "Brotes de soja": "100 g",
    "Cebolleta": "2 tallos",
    "Salsa de pescado": "2 cucharadas",
    "Tamarindo": "2 cucharadas de pasta",
    "Azúcar": "1 cucharada",
    "Cacahuetes": "40 g tostados y picados",
    "Lima": "1 unidad en gajos",
    
  },
  "huevos-pericos": {
    "Huevos": "8 unidades",
    "Tomate": "2 medianos",
    "Cebolla larga": "4 cucharadas picada",
    "Aceite de oliva": "2 cucharadas",
    "Sal": "al gusto"
  },
  "ratatouille": {
    "Berenjena": "1 mediana (350–400 g)",
    "Calabacín": "2 medianos (400 g)",
    "Tomate": "3 medianos (450 g)",
    "Pimiento": "1 mediano (150 g)",
    "Cebolla": "1 mediana (150 g)",
    "Ajo": "2 dientes",
    "Aceite de oliva": "3 cucharadas",
    "Sal": "½ cucharadita",
    "Pimienta negra": "½ cucharadita"
  },
  "paella-valenciana": {
    "Arroz": "400 g",
    "Pollo": "480 g",
    "Conejo": "320 g",
    "Judías verdes": "200 g",
    "Garrofón": "24 unidades",
    "Tomate": "2 maduros rallados",
    "Aceite de oliva": "120 ml",
    "Pimentón dulce": "¾ cucharadita",
    "Azafrán": "unas 32 hebras",
    "Sal": "28 g aprox.",
    "Agua": "2,6 litros en total (se reduce antes de añadir el arroz)"
  },
  "croquetas-pollo": {
    "Pollo": "300 g cocido y picado",
    "Leche": "700 ml",
    "Harina": "80 g para la bechamel + 50 g para rebozar",
    "Mantequilla": "80 g",
    "Huevos": "3 unidades",
    "Pan rallado": "250 g",
    "Aceite de oliva": "suficiente para freír",
    "Sal": "al gusto",
    "Nuez moscada": "1 pizca"
  },
  "fabada-asturiana": {
    "Fabes": "500 g secas",
    "Chorizo": "2 unidades",
    "Morcilla": "2 unidades",
    "Lacón": "1 trozo (250 g)",
    "Panceta": "1 trozo (150 g)",
    "Cebolla": "½ unidad",
    "Ajo": "2 dientes",
    "Laurel": "1 hoja",
    "Azafrán": "unas hebras",
    "Sal": "al gusto, al final",
    "Agua": "2,5 litros aprox. para remojo y cocción"
  },
  "patatas-riojana": {
    "Patata": "1 kg",
    "Chorizo": "250 g",
    "Pimiento verde": "2 unidades",
    "Pimiento rojo seco": "1–2 unidades",
    "Cebolla": "1 mediana (150 g)",
    "Ajo": "2 dientes",
    "Caldo": "700 ml aprox.",
    "Aceite de oliva": "3 cucharadas",
    "Sal": "al gusto",
    "Pimentón dulce": "1 cucharadita",
    "Laurel": "1 hoja",
    "Guindilla": "1 unidad pequeña, opcional",
    "Perejil": "1 cucharada picado"
  },
  "pollo-chilindron": {
    "Pollo": "1,2 kg troceado",
    "Pimiento rojo": "1 grande",
    "Pimiento verde": "1 grande",
    "Tomate": "4 maduros",
    "Cebolla": "1 grande",
    "Ajo": "4 dientes",
    "Jamón serrano": "100 g",
    "Vino blanco": "250 ml",
    "Aceite de oliva": "3 cucharadas",
    "Sal": "al gusto"
  },
  "merluza-verde": {
    "Merluza": "4 lomos (600–700 g)",
    "Ajo": "2 dientes",
    "Perejil": "½ manojo",
    "Caldo de pescado": "200 ml",
    "Harina": "1 cucharada",
    "Aceite de oliva": "2 cucharadas",
    "Sal": "al gusto"
  },
  "salmorejo": {
    "Tomate": "1 kg maduro",
    "Pan": "200 g de miga de pan",
    "Ajo": "1 diente",
    "Huevos": "2 unidades para guarnición",
    "Jamón serrano": "60 g en taquitos",
    "Aceite de oliva": "150 ml",
    "Vinagre de Jerez": "20 ml",
    "Sal": "al gusto"
  },
  "arroz-leche": {
    "Arroz": "100 g",
    "Leche": "1,2 litros",
    "Canela en rama": "2 ramas",
    "Corteza de limón": "1 tira",
    "Azúcar": "180 g",
    "Mantequilla": "50 g",
    "Sal": "1 pizca",
    "Agua": "300 ml aprox. para la primera cocción del arroz"
  },
  "carbonara": {
    "Pasta": "350 g de espaguetis",
    "Guanciale": "100 g",
    "Pecorino romano": "60 g rallado",
    "Yemas de huevo": "4 unidades",
    "Sal": "para el agua de cocción",
    "Pimienta negra": "al gusto"
  },
  "fish-pie": {
    "Pescado blanco": "600 g",
    "Patata": "700 g",
    "Leche": "425 ml",
    "Mantequilla": "50 g",
    "Guisantes": "100 g",
    "Harina": "25 g",
    "Caldo de pescado": "150 ml",
    "Perejil": "2 cucharadas picado",
    "Sal": "al gusto",
    "Pimienta negra": "1 pizca"
  },
  "golabki": {
    "Repollo": "1 grande (12 hojas)",
    "Carne molida": "500 g (mezcla de cerdo y ternera)",
    "Arroz": "150 g en crudo",
    "Cebolla": "1 grande",
    "Ajo": "1 diente",
    "Huevos": "1 huevo grande",
    "Perejil": "2 cucharadas picado",
    "Tomate": "500 ml de passata",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto",
    "Aceite de oliva": "1 cucharada"
  },
  "goulash": {
    "Carne de res": "800 g de morcillo o aguja",
    "Patata": "500 g",
    "Zanahoria": "2 medianas",
    "Chirivía": "2 medianas",
    "Pimiento verde": "2 unidades",
    "Cebolla": "1 grande",
    "Ajo": "2 dientes",
    "Tomate": "2 medianos",
    "Aceite vegetal": "3 cucharadas",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto",
    "Pimentón dulce": "2–3 cucharadas",
    "Comino": "2 cucharaditas",
    "Apio": "2 cucharadas de hojas picadas",
    "Laurel": "1 hoja"
  },
  "couscous": {
    "Cuscús": "200 g",
    "Cebolla": "1 mediana",
    "Zanahoria": "2 medianas",
    "Chirivía": "2 pequeñas",
    "Calabacín": "1 mediano",
    "Garbanzo": "1 lata (400 g), escurrida",
    "Tomate": "1 lata (400 g) triturado",
    "Concentrado de tomate": "1 cucharada",
    "Naranja": "1 mediana",
    "Cilantro": "20 g",
    "Aceite vegetal": "1 cucharada",
    "Cúrcuma": "1 cucharadita",
    "Jengibre": "1 cucharadita molido",
    "Canela en polvo": "½ cucharadita",
    "Caldo": "700 ml",
    "Pimienta negra": "al gusto",
    "Sal": "al gusto"
  },
  "biryani": {
    "Arroz basmati": "300 g",
    "Pollo": "500 g",
    "Yogur": "3 cucharadas",
    "Cebolla": "2 medianas",
    "Ajo": "4 dientes",
    "Jengibre": "2 cm fresco",
    "Garam masala": "1 cucharada",
    "Cúrcuma": "¼ cucharadita",
    "Chile en polvo": "½ cucharadita",
    "Comino": "1 cucharadita",
    "Canela en rama": "1 rama",
    "Cardamomo": "3 vainas",
    "Clavo": "3 unidades",
    "Cilantro": "½ manojo",
    "Menta": "½ manojo pequeño",
    "Ghee": "3 cucharadas",
    "Sal": "¾ cucharadita"
  },
  "shakshuka-verde": {
    "Huevos": "4 grandes",
    "Espinaca": "250 g",
    "Calabacín": "2 pequeños (500 g)",
    "Pimiento verde": "2 unidades",
    "Cebolleta": "2 unidades",
    "Guisantes": "200 g",
    "Ajo": "2 dientes",
    "Chile verde": "1 pequeño, opcional",
    "Aceite de oliva": "2 cucharadas",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto",
    "Comino": "½ cucharadita",
    "Nuez moscada": "1 pizca",
    "Lima": "1 lima pequeña",
    "Crema fresca": "50 g",
    "Queso feta": "80 g"
  },
  "pollo-parmesana": { "Sal": "al gusto" },
  "arroz-chaufa": { "Arroz": "300 g en crudo, cocido y enfriado", "Huevos": "2 unidades", "Pollo": "250 g en dados", "Cebolla": "½ mediana", "Zanahoria": "1 mediana", "Cebolleta": "2 tallos", "Salsa de soja": "3 cucharadas", "Aceite de oliva": "2 cucharadas" },
  "feijoada": { "Frijoles": "400 g secos", "Cerdo": "500 g en trozos", "Chorizo": "200 g", "Cebolla": "1 mediana", "Ajo": "3 dientes", "Aceite vegetal": "1 cucharada", "Arroz": "300 g en crudo", "Sal": "al gusto" },
  "falafel": { "Sal": "1 cucharadita" },
  "pancakes": { "Harina": "200 g", "Leche": "200 ml", "Huevos": "2 unidades", "Mantequilla": "25 g derretida", "Polvo de hornear": "2 cucharaditas", "Sal": "¼ cucharadita" },
  "spring-rolls": { "Pollo": "250 g", "Zanahoria": "1 mediana", "Pepino": "½ mediano", "Lechuga": "8 hojas", "Papel de arroz": "8 obleas grandes" },
  "zurek": { "Caldo": "1,5 litros", "Salchicha blanca polaca": "400 g", "Huevos": "4 unidades", "Ajo": "2 dientes", "Cebolla": "1 mediana", "Zakwas de centeno": "400 ml", "Mejorana": "1 cucharada seca", "Sal": "al gusto", "Pimienta negra": "¼ cucharadita" },
  "naan": { "Harina": "400 g", "Yogur": "150 g natural", "Leche": "120 ml tibia", "Levadura seca": "5 g", "Aceite de oliva": "1 cucharada", "Sal": "1 cucharadita" },
  "bigos": {
    "Repollo": "500 g de col blanca fresca, cortada fina",
    "Chucrut": "700 g escurrido",
    "Cerdo": "400 g de paleta o aguja en cubos",
    "Salchicha ahumada polaca": "250 g de kiełbasa en rodajas",
    "Cebolla": "1 mediana",
    "Tomate": "150 g triturado",
    "Setas secas": "20 g",
    "Ciruelas pasas": "50 g sin hueso",
    "Laurel": "2 hojas",
    "Aceite de oliva": "1 cucharada",
    "Sal": "al gusto",
    "Pimienta negra": "½ cucharadita"
  },
  "lomo-saltado": { "Carne de res": "500 g en tiras", "Patata": "500 g", "Tomate": "2 medianos", "Cebolla": "1 roja grande", "Ajo": "2 dientes", "Arroz": "300 g en crudo", "Salsa de soja": "3 cucharadas", "Vinagre": "2 cucharadas", "Cilantro": "½ manojo", "Aceite de oliva": "4 cucharadas", "Sal": "al gusto" },
  "mangú": { "Plátano": "4 plátanos verdes", "Cebolla": "1 grande", "Aceite de oliva": "2 cucharadas", "Vinagre": "2 cucharadas", "Sal": "al gusto", "Mantequilla": "20 g" },
  "miso-soup": {
    "Dashi": "1 sobre o 1 cucharadita de dashi granulado",
    "Miso": "3 cucharadas (45 g)",
    "Tofu": "200 g",
    "Wakame": "5 g seco",
    "Cebolleta": "1 tallo",
    "Espinaca": "50 g",
    "Agua": "1 litro para preparar el caldo"
  },
  "kimchi-pancake": {
    "Kimchi": "150 g bien fermentado",
    "Salmuera de kimchi": "60 ml",
    "Cebolleta": "2 unidades",
    "Harina": "60 g",
    "Harina de arroz": "60 g",
    "Huevos": "1 huevo grande",
    "Aceite vegetal": "4 cucharadas",
    "Azúcar": "½ cucharadita",
    "Salsa de soja": "2 cucharadas",
    "Vinagre de arroz": "2 cucharadas",
    "Aceite de sésamo": "1 cucharadita",
    "Semillas de sésamo": "1 cucharadita"
  },
  "chilaquiles": {
    "Tortillas de maíz": "12 unidades",
    "Tomate": "3 medianos (aprox. 400 g)",
    "Chile guajillo": "6 unidades, sin semillas",
    "Ajo": "2 dientes",
    "Cebolla": "¾ unidad (¼ para salsa y ½ para servir)",
    "Aceite vegetal": "150 ml para freír + 1 cucharada para la salsa",
    "Epazote": "2 ramas",
    "Sal": "al gusto",
    "Huevos": "4 unidades",
    "Crema ácida": "200 ml",
    "Queso fresco": "250 g",
    "Frijoles negros": "2 tazas refritos, opcional"
  },
  "pabellon": {
    "Carne de res": "900 g de falda o flank steak",
    "Caraotas negras": "400 g cocidas",
    "Arroz": "300 g en crudo",
    "Plátano maduro": "2 unidades",
    "Cebolla": "2 medianas",
    "Pimiento rojo": "150 g",
    "Ajo": "3 dientes",
    "Tomate triturado": "225 g",
    "Aceite vegetal": "60 ml",
    "Comino": "1 cucharadita",
    "Orégano": "1 cucharada",
    "Salsa inglesa": "1 cucharada",
    "Laurel": "2 hojas",
    "Caldo": "1,5 litros aprox.",
    "Sal": "al gusto",
    "Pimienta negra": "al gusto"
  },
  "arepa-rellena": {
    "Harina de maíz precocida": "300 g",
    "Agua": "400 ml aprox.",
    "Queso blanco": "200 g rallado",
    "Sal": "1 cucharadita",
    "Mantequilla": "20 g para la plancha"
  },
  "lasana-carne": {
    "Ajo": "2 dientes",
    "Aceite de oliva": "2 cucharadas"
  },
  "gnocchi-patata": {
    "Patata": "600 g",
    "Harina": "250 g aprox.",
    "Huevos": "4 unidades",
    "Tomate": "4 medianos maduros (aprox. 500 g)",
    "Ajo": "2 dientes",
    "Aceite de oliva": "2 cucharadas",
    "Queso": "150 g rallado",
    "Sal": "al gusto"
  },
  "pizza-margarita": {
    "Harina": "500 g",
    "Agua": "325 ml",
    "Levadura seca": "3 g",
    "Tomate triturado": "300 g",
    "Queso mozzarella": "350 g",
    "Albahaca fresca": "8–10 hojas",
    "Aceite de oliva": "2 cucharadas",
    "Sal": "10 g"
  },
  "dal-tadka": {
    "Lentejas": "250 g",
    "Tomate": "2 medianos",
    "Cebolla": "1 mediana",
    "Ajo": "3 dientes",
    "Jengibre": "2 cm fresco",
    "Comino": "1 cucharadita",
    "Cúrcuma": "½ cucharadita",
    "Semillas de mostaza": "1 cucharadita",
    "Chile seco": "1 pequeño, opcional",
    "Aceite de oliva": "2 cucharadas",
    "Cilantro": "½ manojo",
    "Sal": "al gusto",
    "Agua": "1 litro aprox. para cocer las lentejas"
  },
  "pho": {
    "Pollo": "700 g de pollo con hueso",
    "Fideos de arroz": "300 g",
    "Cebolla": "1 mediana",
    "Jengibre": "60 g",
    "Anís estrellado": "3 estrellas",
    "Canela en rama": "1 rama de 5 cm",
    "Caldo": "2,5 litros de caldo de pollo bajo en sal",
    "Salsa de pescado": "3 cucharadas",
    "Cilantro": "½ manojo",
    "Lima": "2 unidades",
    "Brotes de soja": "200 g",
    "Sal": "al gusto"
  },
  "pozole": {
    "Cerdo": "700 g de espaldilla o pierna",
    "Maíz pozolero": "800 g cocido y escurrido",
    "Chile guajillo": "4 unidades",
    "Chile ancho": "2 unidades",
    "Ajo": "4 dientes",
    "Cebolla": "1 mediana",
    "Orégano": "1 cucharadita",
    "Laurel": "2 hojas",
    "Agua": "3 litros aprox. para cocer la carne, preparar el maíz y rehidratar los chiles",
    "Caldo": "2 litros de caldo de cocción del cerdo",
    "Repollo": "200 g finamente cortado",
    "Rábano": "4 unidades",
    "Limón": "2 unidades en gajos",
    "Sal": "al gusto"
  },
  "empanada-gallega": {
    "Agua": "220 ml aprox. para la masa",
    "Huevos": "2 unidades (uno para el relleno y otro para pintar)",
    "Harina": "500 g",
    "Levadura seca": "7 g",
    "Pollo": "400 g",
    "Tomate": "2 medianos",
    "Cebolla": "1 mediana",
    "Pimiento": "1 mediano",
    "Aceite de oliva": "4 cucharadas en total",
    "Sal": "1 cucharadita"
  }
};
export const expandedRecipes=dishes.map(([id,name,country,category,meal,time,ingredientText,kind],index)=>{
 const names=ingredientText.split(",");
 return {id,name,country,category,meal,time,difficulty:time>90?"Alta":time>40?"Media":"Fácil",budget:time<60,emoji:emoji[names[0]]||"🍽️",description:({"albondigas-tomate":"Albóndigas tiernas cocinadas en una salsa de tomate y cebolla hecha en casa.","croquetas-pollo":"Croquetas de pollo con bechamel espesa y rebozado crujiente; la masa necesita al menos 3 horas de refrigeración antes de freír.","gazpacho-andaluz":"Sopa fría de verduras; requiere al menos 2 horas de refrigeración, no incluidas en el tiempo de preparación.","salmorejo":"Crema fría de tomate y pan; necesita al menos 1 hora de refrigeración, no incluida en el tiempo de preparación.","flan-huevo":"Flan horneado al baño María; necesita enfriarse y refrigerarse al menos 4 horas antes de desmoldar.","pizza-margarita":"Pizza casera con masa fermentada; el tiempo total incluye 60–90 minutos de levado.","fabada-asturiana":"Fabada de fabes secas y compango; requiere 10–12 horas de remojo previo, no incluidas en los 150 minutos.","falafel":"Falafel de garbanzos secos; necesita 12–18 horas de remojo y 30 minutos de reposo, no incluidos en los 35 minutos.","feijoada":"Feijoada de frijoles negros secos y carnes; los frijoles necesitan remojo durante la noche, no incluido en los 150 minutos.","zurek":"Sopa polaca de centeno fermentado con salchicha blanca y huevo; el zakwas debe comprarse preparado o fermentarse varios días antes.","naan":"Pan naan fermentado con yogur y levadura; el tiempo total incluye el levado de la masa.","biryani":"Arroz especiado con pollo; el tiempo contempla el remojo del arroz y el marinado breve del pollo.","pollo-guisado-patatas":"Pollo dorado y guisado lentamente con patatas, zanahoria y un sofrito sencillo.","judias-patata-huevo":"Verduras cocidas con un refrito suave de ajo y huevo: comida cotidiana y económica.","pasta-verduras":"Macarrones con verduras de sartén y una salsa ligera de tomate.","crema-calabacin":"Crema suave de calabacín y patata, sin técnicas complicadas ni ingredientes difíciles.","arroz-cubana":"Arroz blanco con tomate casero y huevo frito, un clásico sencillo de diario.","tortilla-calabacin":"Tortilla jugosa de calabacín y cebolla, hecha en una sola sartén.","patatas-pobres":"Patatas, cebolla y pimiento cocinados lentamente hasta quedar tiernos y sabrosos.","sopa-pollo-casera":"Caldo casero con pollo, patata y zanahoria, sencillo y reconfortante.","arroz-verduras-casero":"Arroz de cazuela con verduras habituales y un sofrito casero."}[id]||"Preparación casera de "+country+" con ingredientes cotidianos y pasos sencillos."),ingredients:names,amounts:Object.fromEntries(names.map((n,i)=>[n,recipeAmountOverrides[id]?.[n]||amount(n)])),steps:recipeSpecificSteps[id]||steps[kind],recommendations:({"pollo-parmesana":["Lávate las manos y limpia las superficies después de manipular pollo crudo.","No reutilices platos, pinzas ni utensilios que hayan estado en contacto con el pollo crudo.","Comprueba que el centro del filete alcance 74 °C."]}[id]||[]),servings:4,image:({"lentejas-caseras-verduras":"./assets/recipes/lentejas-caseras-con-verduras.jpg","pollo-sudado-colombiano":"./assets/recipes/pollo-sudado-colombiano.jpg","carne-molida-papas":"./assets/recipes/carne-molida-con-papas.jpg","huevos-pericos":"./assets/recipes/huevos-pericos.jpg","kotlet-mielony":"./assets/recipes/kotlet-mielony-polaco.jpg","sopa-tomate-arroz":"./assets/recipes/sopa-de-tomate-con-arroz.jpg","albondigas-tomate":"https://cdn.pixabay.com/photo/2015/02/08/10/31/albondigas-628290_1280.jpg","arroz-cubana":"./assets/recipes/arroz-a-la-cubana.jpg","crema-calabacin":"./assets/recipes/crema-de-calabacin.jpg","pasta-verduras":"./assets/recipes/macarrones-con-verduras.jpg","judias-patata-huevo":"./assets/recipes/judias-verdes-con-patatas-y-huevo.jpg","tortilla-calabacin":"./assets/recipes/tortilla-de-calabacin.jpg","patatas-pobres":"./assets/recipes/patatas-a-lo-pobre.jpg","sopa-pollo-casera":"./assets/recipes/sopa-casera-de-pollo.jpg","arroz-verduras-casero":"./assets/recipes/arroz-con-verduras-hd.jpg"})[id]||("https://que-cocino-hoy-ai.cze-amigo-hever.workers.dev/recipe-images/"+id+"?v=4")};
});
