---
{
  "articleId": "hc-search-current-folder",
  "locale": "es",
  "revision": 1,
  "title": "Busca dentro de la carpeta correcta",
  "summary": "Busca nombres de archivos y carpetas en una carpeta de dosya, conoce el ámbito no recursivo y la espera de 300 ms y resuelve la falta de coincidencias esperadas.",
  "category": "files",
  "articleSlug": "search-current-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local el 2026-10-14: apps/web/src/pages/files.tsx, apps/web/src/lib/files-request.ts, apps/api/src/pages/api/files/index.ts y apps/api/src/lib/repo/repo-d1/listing.ts; no se accedió a búsquedas de producción. Corrección puntual comprobada el 2026-10-22 con apps/api/src/lib/listing/folder-listing-core.ts y apps/api/src/pages/api/files/index.search-sort.unit.test.ts: la consulta por nombre del directorio actual filtra carpetas y archivos, sin buscar recursivamente en descendientes. La fecha de revisión integral y las capturas conservan su alcance original. No se realizaron búsquedas en producción.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "buscar en carpeta actual",
    "búsqueda, orden y vistas",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "a484922c74ee241190fd97c64fe3d81bfca75f8a66c1ebac5111866a146d7d5b"
}
---
El campo normal **Buscar archivos…** busca nombres de archivos y carpetas directamente dentro de la carpeta de la ruta de navegación. No hay selector de ámbito ni se incluyen coincidencias de carpetas descendientes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" alt="Búsqueda en carpeta: ruta de navegación, nombre, actualización tras 300 milisegundos, hijos directos y paginación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre primero la carpeta, busca sus archivos directos y revisa la ruta si una coincidencia anidada queda fuera del ámbito. <a class="workflow-map-full" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos** en la web, usa la ruta o abre carpetas hasta llegar a la prevista. Para miembros con acceso limitado a una carpeta, la raíz aparente es la carpeta asignada: no pueden buscar por encima.
2. Escribe parte del nombre en **Buscar archivos…**. No distingue mayúsculas en texto ASCII; % y _ son caracteres normales, no comodines.
3. Espera 300 milisegundos tras la última pulsación. dosya guarda la consulta en q de la URL y vuelve a la página 1.
4. Revisa los archivos y las carpetas coincidentes que contiene directamente. La consulta también filtra carpetas; para ver archivos de una subcarpeta coincidente, ábrela.
5. Usa **Anterior** o **Siguiente** si aparece **Página X de Y**. La web pide 100 filas por página; la API acepta de 10 a 500.
6. Para buscar en otra carpeta, ábrela sin vaciar la consulta. La navegación conserva q, la aplica a los nuevos hijos directos y reinicia las páginas.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Resultados de Archivos para comparar los nombres coincidentes con la ruta actual y los controles de página." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Revisa la ruta actual y cada nombre devuelto: las subcarpetas visibles permiten navegar, no son coincidencias recursivas de sus archivos. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El resultado contiene archivos listados no eliminados cuyo nombre incluye la consulta y cuyo ID de carpeta coincide exactamente con la ubicación actual. Un elemento puede aparecer restringido si su bloqueo propio es `full_lock`; desbloquéalo antes de abrir sus datos. En la raíz del espacio de trabajo, la misma regla se aplica a los archivos de la raíz. No se buscan texto de documentos, etiquetas de audio, comentarios ni otros metadatos.

La operación es de solo lectura. Respeta el permiso de Archivos, las restricciones de acceso a carpetas, la ocultación y la visibilidad con bloqueo completo. Vaciar la consulta no expone contenido fuera del acceso del miembro.

## Solución de problemas

- **Falta una coincidencia de una subcarpeta.** Ábrela y deja que se ejecute la consulta conservada; esta búsqueda no es recursiva.
- **Aparecen carpetas junto a archivos coincidentes.** Se filtran ambos por nombre. Una carpeta coincidente permite navegar; no implica coincidencias de sus archivos.
- **Aparece Ningún archivo coincide con tu búsqueda.** Quita puntuación o acorta el fragmento del nombre y espera la pausa de aplicación.
- **Aparece No se pudo cargar esta carpeta.** Lee el error concreto debajo y pulsa **Reintentar**. Si cambió tu acceso, vuelve a una carpeta de tu ámbito asignado.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Organiza archivos](/files/organize-files)
