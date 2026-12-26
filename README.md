# ¿Qué Cocino Hoy?

Aplicación web progresiva para descubrir qué cocinar con los ingredientes disponibles en casa. Está pensada primero para móviles y se puede probar desde el navegador antes de empaquetarla para Android con Capacitor.

## Funciones actuales
- Catálogo inicial de 16 recetas con ingredientes, cantidades y pasos.
- Despensa con selección de ingredientes y alta de ingredientes personalizados.
- Búsqueda de recetas por nombre, descripción, categoría o ingrediente.
- Coincidencia de recetas según lo que ya hay en la despensa.
- Filtros de tiempo, dificultad y presupuesto.
- Botón «Sorpréndeme».
- Fichas con cantidades ajustables por porciones.
- Lista de compras manual y generación de faltantes desde una receta.
- Planificador semanal de lunes a domingo.
- Favoritos.
- Datos guardados localmente en el dispositivo.
- Diseño responsive, manifiesto PWA y caché básica offline.

## Probar en local
La aplicación utiliza JavaScript ES Modules. No abras `index.html` como archivo local: utiliza un servidor HTTP.

Con Node.js instalado:
```bash
npx serve .
``
Abre la URL local que muestre el servidor.

## Publicación web
El workflow `.github/workflows/pages.yml` despliega la carpeta raíz a GitHub Pages al recibir cambios en `main`. En el repositorio, entra en **Settings → Pages** y selecciona **GitHub Actions** como Build and deployment source para habilitar la primera publicación.

## Validación
```bash
npm run check
npm test
``
Los workflows de GitHub Actions ejecutan estas comprobaciones en cada push.

## Próximas etapas
1. Probar y corregir la experiencia en móvil.
2. Ampliar el recetario con contenido revisado y fotografías consistentes.
3. Añadir preferencias alimentarias, alergias y control de caducidad.
4. Incorporar planificación con lista de compra consolidada.
5. Evaluar sincronización en la nube y funciones de IA sin hacer que la app dependa de servicios de pago.
6. Empaquetar la versión estable para Android con Capacitor.

## Privacidad
En esta primera versión, despensa, favoritos, plan y lista de compras se guardan en el almacenamiento local del navegador. No se envían a un servidor.

## Centro de cocina (nueva etapa)
- Registro de alimentos con fecha de caducidad y avisos visuales por proximidad de fecha.
- Calculadora de coste por receta: el usuario introduce precios orientativos por ingrediente; se guardan localmente.
- Ajuste familiar de cantidades desde la ficha de receta.
- Explorador inicial de sabores colombianos, polacos, mexicanos, italianos e internacionales (catálogo por ampliar).
- Sugerencias de aprovechamiento según la despensa y alimentos próximos a vencer.
- Lectura en voz alta de los pasos mediante las voces disponibles en el navegador.
- Estimación nutricional heurística por receta, claramente orientativa.
- Selección de fotografías desde cámara/galería para registrar alimentos manualmente.

### Funciones que necesitan conexión adicional
El escáner todavía no reconoce automáticamente los alimentos de una fotografía y el chef aún no genera recetas con un modelo generativo. Para habilitar ambas funciones de IA real hace falta un backend seguro que gestione la clave del proveedor de visión/lenguaje; no se debe incluir una clave privada en el JavaScript público de GitHub Pages. La fotografía seleccionada permanece en el navegador en esta versión y los ingredientes se pueden registrar manualmente.

## Imágenes de cocina
Se añadieron dos recursos fotográficos originales generados con IA y optimizados en WebP para la despensa, el escáner y la sección de cocina internacional:
- `assets/food-ingredients-recipes.webp`
- `assets/food-world-recipes.webp`
Las imágenes se incluyen en el App Shell para disponibilidad offline. Las fichas de recetas existentes siguen utilizando sus fotografías remotas; el siguiente paso visual será sustituirlas progresivamente por fotografías individuales generadas para cada plato.

## IA recomendada para la siguiente integración
Cloudflare Workers AI es la opción recomendada para el backend: Moondream 3.1 para reconocer ingredientes en fotos, un modelo de texto ligero para crear recetas personalizadas y FLUX.1 Schnell para generar imágenes. La integración debe ejecutarse desde un Worker con binding AI; nunca desde el JavaScript público de GitHub Pages.


## Créditos de fotografías de recetas

Las siguientes imágenes se muestran desde Wikimedia Commons. Se conservan los enlaces a sus páginas de archivo y licencias:

- **Tortilla de patata:** Tamorlan, [Tortilla de patatas en un plato](https://commons.wikimedia.org/wiki/File:Tortilla_de_patatas_en_un_plato.jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- **Lentejas guisadas:** Marco Antonio Correa Flores, [Lentejas 04.JPG](https://commons.wikimedia.org/wiki/File:Lentejas_04.JPG), CC BY-SA 4.0.
- **Huevos revueltos con tomate y espinacas:** ProserpinaCore, [archivo en Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Huevos_revueltos_con_tomate_y_espinacas.png), CC BY-SA 4.0.
- **Frijoles guisados:** Juan Emilio Prades Bel, [Guiso de frijoles negros](https://commons.wikimedia.org/wiki/File:Guiso_de_frijoles_negros.jpg), CC BY-SA 4.0.

Se mantienen los créditos de los autores y las condiciones de atribución y compartir igual aplicables a las imágenes CC BY-SA.


## Ampliación del recetario (diciembre de 2026)

- Catálogo ampliado a más de 100 recetas caseras de distintas cocinas y países, con desayuno, almuerzo, cena, sopas, acompañamientos, panes y postres.
- El catálogo conserva imágenes de respaldo para las recetas aún no revisadas. Se está sustituyendo progresivamente ese material por fotografías gastronómicas reales, seleccionadas por coincidencia con el plato y procedentes de bancos con licencia gratuita.
- El módulo independiente Pequeños Comensales incorpora 30 ideas para 6–8, 9–11 y 12–24 meses, con preparación a cuchara y BLW cuando corresponde, advertencias de textura, alérgenos y supervisión.
- Las imágenes infantiles se generan con una indicación visual específica para mostrar purés, machacados o alimentos blandos apropiados al plato descrito.
- Las fotografías se sirven desde el Worker con caché de larga duración; no se publican claves de IA en el frontend.


## Fotografías reales seleccionadas (diciembre de 2026)

- Se incorporó un catálogo independiente en `data/recipe-photos.js` que sustituye la imagen de respaldo solo cuando existe una fotografía real seleccionada para esa receta.
- La primera selección incluye 15 recetas: arroz con pollo, pasta con tomate, tortilla española, lentejas, tortitas de plátano, bandeja paisa, salmón al horno, sopa de verduras, pollo guisado, arepas de queso, minestrone, pierogi, lasaña, arroz frito y empanadas.
- Se muestran créditos del fotógrafo en la ficha de receta y se documentan fuente y licencia en `PHOTO_CREDITS.md`.
- Las fotos proceden de Pexels, Pixabay y Unsplash. El resto del catálogo se revisará por tandas; no se asigna una foto genérica a un plato que no corresponda.


## Curaduría gastronómica y nueva tanda de recetas

La colección visible se revisa con criterios editoriales: se ocultan recetas de un solo paso, combinaciones triviales y salsas o guarniciones sin entidad de plato independiente. La lista de exclusiones está centralizada en `data/recipe-curation.js`, sin borrar el historial de los datos originales.

Se añadieron siete recetas completas con cantidades para cuatro raciones y pasos propios:
- Ajiaco santafereño colombiano.
- Empanadas colombianas de carne y papa.
- Phở bò vietnamita.
- Ramen japonés de pollo, huevo y setas.
- Sopa de cebolla francesa gratinada.
- Kotlet schabowy polaco con patatas.
- Paella de mariscos.

La nueva tanda incorpora además fotografías Pexels de alta resolución y licencia gratuita para platos ya existentes: paella valenciana, pizza napolitana, butter chicken, biryani, pad thai, phở, risotto, enchiladas y bibimbap. Los autores, enlaces originales y resoluciones publicadas se documentan en `PHOTO_CREDITS.md`.

La sección polaca también dispone ahora de fotografías específicas para bigos, gołąbki, pierogi y kotlet schabowy.
