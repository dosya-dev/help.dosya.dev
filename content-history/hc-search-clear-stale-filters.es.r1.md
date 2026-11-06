---
{
  "articleId": "hc-search-clear-stale-filters",
  "locale": "es",
  "revision": 1,
  "title": "Quita los filtros de búsquedas anteriores",
  "summary": "Quita las restricciones reales de búsqueda web: reinicia la pestaña, elimina el token ext, vacía la consulta y distingue la búsqueda global de los filtros de Archivos.",
  "category": "files",
  "articleSlug": "search-clear-stale-filters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/pages/files.tsx. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "quitar filtros de búsqueda anteriores",
    "detalles de búsqueda avanzada de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "a0f603586eb9e825de0bae4c140bde1db0fd485cfb0dc6b6988f3fa36e852d83"
}
---
dosya tiene dos zonas de búsqueda. La cabecera y `/search` consultan el espacio de trabajo activo; la búsqueda de la barra de **Archivos** también puede estar dentro de una carpeta, filtro lateral o grupo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" alt="Reiniciar búsqueda: vuelve a Todos, sustituye la consulta, reinicia la vista lateral de Archivos y busca de nuevo en el espacio de trabajo previsto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vuelve a Todos, vacía y sustituye la consulta, reinicia la vista lateral de Archivos y busca de nuevo en el espacio de trabajo previsto. <a class="workflow-map-full" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los resultados solo tienen pestañas **Todos**, **Archivos**, **Carpetas**, **Compartido** y **Solicitudes de archivos**. El tipo puede indicarse en la consulta con `ext:pdf`; no hay controles de filtro por fecha o carpeta. En Archivos, la ruta, la selección lateral, el grupo y la búsqueda son restricciones separadas.

## Pasos

1. En los resultados, elige **Todos** para que ninguna pestaña oculte un tipo válido.
2. Quita `ext:_type_` del inicio o final si ya no quieres restringir la extensión.
3. Vacía toda la consulta y escribe el nuevo nombre sin comillas ni sufijos anteriores.
4. Si usas **Archivos**, vacía **Buscar archivos…** y revisa la ruta, el grupo y la opción lateral activa.
5. Elige **Todos** en la barra lateral o usa **Mostrar todos los archivos** si sigue activa otra vista de contenido o estado.
6. Busca con las restricciones retiradas en el espacio de trabajo previsto y comprueba los recuentos antes de abrir elementos.

`ext:` no distingue mayúsculas, admite un punto opcional y debe llevar de 1 a 16 letras o dígitos. Solo se interpretan filtros al inicio o final. Cambiar de pestaña modifica lo mostrado localmente; no envía una consulta más amplia al espacio de trabajo.

## Resultado esperado

La siguiente búsqueda usa solo la nueva consulta y el espacio de trabajo activo. Cualquier restricción de carpeta o tipo restante aparece en la ruta o barra lateral de Archivos; no se conserva como un filtro inexistente de resultados.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Filtra la búsqueda por tipo de archivo](/files/search-file-type)
