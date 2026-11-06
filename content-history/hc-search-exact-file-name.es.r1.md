---
{
  "articleId": "hc-search-exact-file-name",
  "locale": "es",
  "revision": 1,
  "title": "Busca un nombre de archivo exacto",
  "summary": "Busca con el nombre completo y la extensión. La búsqueda usa fragmentos, no coincidencias exactas entre comillas. Comprueba los metadatos y la carpeta antes de abrir el archivo.",
  "category": "files",
  "articleSlug": "search-exact-file-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/components/file-viewer.tsx. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "buscar nombre de archivo exacto",
    "detalles de búsqueda avanzada de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "85e1bc4669ebc920d6a98bfaa39d74605ea2f25afbf7f13f9e7a943433617c51"
}
---
dosya busca fragmentos sin distinguir mayúsculas y minúsculas. El nombre completo con extensión acota el patrón; las comillas no activan un modo de coincidencia exacta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" alt="Búsqueda por nombre completo: introduce el nombre y la extensión, revisa el recuento de Archivos y las filas coincidentes, abre la carpeta y comprueba los detalles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Introduce el nombre completo y la extensión, revisa el recuento de Archivos y las coincidencias, abre la carpeta y comprueba los detalles. <a class="workflow-map-full" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La búsqueda de la cabecera solicita archivos al escribir al menos dos caracteres, sin contar los espacios exteriores, y tras una pausa de 250 ms. Muestra hasta cinco archivos y tres carpetas. La página completa pide hasta 50 filas por tipo, separadas en pestañas con recuentos.

## Pasos

1. Abre la búsqueda en el espacio de trabajo al que pertenece el archivo y escribe su nombre completo con extensión.
2. Espera los 250 ms de la cabecera o abre los resultados completos para ver los recuentos por categoría.
3. Elige **Archivos** y compara cada nombre carácter a carácter; descarta coincidencias aproximadas de la búsqueda por fragmentos.
4. Usa el tamaño, la persona que lo subió y la fecha de creación para distinguir nombres idénticos.
5. Abre la carpeta candidata y después la pestaña **Detalles** del archivo para comprobar el contexto y la versión actual.
6. Si no hay coincidencias, quita solo caracteres dudosos o busca una parte distintiva; no añadas comillas esperando una sintaxis exacta.

Puedes añadir al inicio o al final un filtro como `ext:pdf` para limitar la extensión del archivo. `ext:pdf` solo lista ese tipo. Las reglas de acceso excluyen elementos ocultos, descendientes bloqueados o fuera del ámbito; la ausencia puede deberse a permisos, no a cómo has escrito el nombre.

## Resultado esperado

Identificas el registro previsto comparando el nombre completo, la carpeta y los metadatos. No confundes coincidencias aproximadas ni archivos inaccesibles con un resultado exacto.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Filtra la búsqueda por tipo de archivo](/files/search-file-type)
