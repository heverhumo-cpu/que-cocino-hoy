# ¿Qué Cocino Hoy?

Aplicación web progresiva para descubrir recetas con los ingredientes disponibles en casa, guardar favoritas y planificar comidas.

## Desarrollo
Es una aplicación estática basada en HTML, CSS y JavaScript ES Modules. No necesita instalar dependencias para ejecutarse.

1. Clona el repositorio.
2. Abre la carpeta con un servidor local (por ejemplo, Live Server en VS Code).
3. Abre la dirección local que te proporciona el servidor.

No abras el HTML directamente como archivo: los módulos JavaScript y el service worker necesitan HTTP/HTTPS.

## Publicación
Se puede publicar desde GitHub Pages usando la rama `main` y la carpeta raíz. La aplicación está preparada para ejecutarse en una ruta de proyecto de GitHub Pages.

## PWA y Android
Incluye manifiesto y service worker para instalación y caché básica. La integración con Capacitor se añadirá en una fase posterior, una vez validada la experiencia web.

## Estado de la primera versión
- Catálogo inicial de recetas.
- Selección de ingredientes disponibles en la despensa.
- Ordenación de recetas según coincidencia de ingredientes.
- Categorías y filtros.
- Favoritos persistentes en el dispositivo.
- Fichas con ingredientes y preparación paso a paso.
- Diseño responsive y base PWA.
