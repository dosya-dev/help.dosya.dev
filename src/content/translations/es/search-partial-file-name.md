---
{
  "articleId": "hc-search-partial-file-name",
  "locale": "es",
  "revision": 1,
  "title": "Encuentra un archivo por parte de su nombre",
  "summary": "Busca una parte estable del nombre, conoce la coincidencia por fragmentos sin distinguir mayúsculas y el mínimo de dos caracteres de la cabecera y comprueba los metadatos.",
  "category": "files",
  "articleSlug": "search-partial-file-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/lib/search/match.ts. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "buscar nombre parcial de archivo",
    "detalles de búsqueda avanzada de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "879ba0b01efd49067ef18fe606d8c24b294eb591f87c46ba847fab083dc9411e"
}
---
Usa la parte del nombre que sea menos probable que cambie: un código de proyecto, una palabra poco común o un fragmento de fecha. dosya encuentra ese texto en cualquier posición del nombre, sin exigir comodines.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" alt="Búsqueda parcial: elige un fragmento distintivo, escribe al menos dos caracteres, acota a Archivos, compara los metadatos y comprueba la carpeta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige un fragmento distintivo del nombre, escribe al menos dos caracteres, acota a Archivos, compara los metadatos y comprueba la carpeta. <a class="workflow-map-full" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La búsqueda de archivos de la cabecera requiere al menos dos caracteres tras quitar espacios exteriores y espera 250 ms antes de pedir resultados. SQL busca fragmentos sin distinguir mayúsculas. Los porcentajes y los guiones bajos son texto literal, no comodines.

## Pasos

1. Confirma el espacio de trabajo activo y elige un fragmento distintivo de al menos dos caracteres.
2. Escribe esa parte del nombre sin sufijos temporales de conflicto que no conozcas con certeza.
3. Elige el grupo **Archivos** o abre los resultados completos si el menú compacto se queda corto.
4. Añade `ext:_type_` al inicio o al final solo si conoces la extensión.
5. Compara el nombre, el tamaño, la persona que lo subió y la fecha de creación de los archivos candidatos.
6. Abre la carpeta y los detalles del visor antes de modificar o compartir el archivo elegido.

Una consulta de un carácter en la cabecera no llama al punto de conexión de archivos, aunque puede mostrar sugerencias de navegación estáticas. El menú limita los archivos a cinco y las carpetas a tres. Abre los resultados completos si esos límites ocultan candidatos.

## Resultado esperado

La consulta parcial devuelve pocos candidatos pertinentes. Confirmas el archivo previsto por su carpeta y sus metadatos, no solo por el fragmento de nombre.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Filtra la búsqueda por tipo de archivo](/files/search-file-type)
