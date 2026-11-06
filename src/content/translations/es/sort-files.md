---
{
  "articleId": "hc-sort-files",
  "locale": "es",
  "revision": 1,
  "title": "Ordena archivos por nombre, tamaño o fecha",
  "summary": "Ordena Archivos con las seis opciones de la barra o una columna visible, conoce la dirección del primer clic y comprueba el orden sin modificar los archivos guardados.",
  "category": "files",
  "articleSlug": "sort-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/pages/files.tsx, apps/web/src/lib/list-sort.ts, apps/api/src/lib/list-sort.ts y apps/web/src/lib/file-columns.tsx el 2026-10-14. No se consultó producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ordenar archivos",
    "búsqueda, orden y vistas",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "6db34108fddde05cc1bcb23a4e7de339623d4055a9e0b2ce734d6c37a9aac95a"
}
---
Ordenar cambia el orden devuelto en la vista normal activa de Archivos; no renombra, mueve ni reescribe elementos. Las carpetas normales, Eliminado y los grupos ofrecen seis opciones en la barra; en la vista de lista puedes ordenar por columnas visibles compatibles. La biblioteca de fotos usa su propio estado y opciones.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sort-files-workflow-map-2026-10-14.webp" alt="Mapa en modo claro y oscuro: abrir Archivos, elegir el campo y la dirección, comprobar las primeras y últimas filas y confirmar el orden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa muestra cómo ordenar una vista activa de Archivos desde la barra o las cabeceras de tabla. <a class="workflow-map-full" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Opciones disponibles.** Fuera de la biblioteca de fotos, la barra ofrece **Más reciente**, **Más antiguo**, **Nombre A-Z**, **Nombre Z-A**, **Más grande** y **Más pequeño**. Por defecto, aparecen primero los creados más recientemente.

## Pasos

1. Abre **Archivos** y entra en la carpeta normal, Eliminado o grupo que quieras ordenar. Aplica antes la búsqueda si solo quieres ordenar coincidencias.
2. Abre el menú junto a la búsqueda y elige una de las seis opciones. Solo se guarda en el estado de la página: actualizar o compartir su URL devuelve la vista normal a **Más reciente**.
3. Para otro campo, cambia a lista, pulsa **Columnas** y activa la columna. Se admiten Tipo, Extensión, Versión, Subido por, Región, Origen, Enlaces y Comentarios.
4. Pulsa una cabecera una vez. Los campos de texto empiezan en ascendente; tamaños, fechas, versiones y recuentos de enlaces y comentarios, en descendente.
5. Púlsala de nuevo para invertir el orden. La flecha indica la dirección; la barra muestra una etiqueta compuesta, como **Subido por ↑**.
6. Revisa las primeras y últimas filas dentro de cada sección: las carpetas permanecen por encima de los archivos.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Resultados de roadmap en Archivos: menú Más reciente y columna Creado sobre un resultado PDF." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Esta vista muestra el orden de la barra y la columna ordenable Creado para el resultado actual. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Fechas especiales.** En elementos eliminados, Modificado pasa a **Eliminado** y usa la fecha de eliminación. Las bibliotecas de fotos usan Captura: primero la fecha de captura, luego la creación de origen y después la subida. La biblioteca tiene opciones de orden y carga propias; no le corresponden las seis opciones normales.

## Resultado esperado

La flecha o etiqueta activa indica el campo y la dirección, y cada sección de carpetas o archivos respeta ese orden. Ordenar la lista no cambia los metadatos ni los bytes de los archivos.

## Guías relacionadas

- [Acota Archivos mediante una búsqueda](/files/search-files)
- [Organiza archivos en una estructura duradera](/files/organize-files)
