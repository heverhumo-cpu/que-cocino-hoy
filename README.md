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
