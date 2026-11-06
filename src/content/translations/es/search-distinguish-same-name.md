---
{
  "articleId": "hc-search-distinguish-same-name",
  "locale": "es",
  "revision": 1,
  "title": "Distingue archivos con el mismo nombre",
  "summary": "Distingue resultados homónimos por espacio de trabajo, carpeta de destino, tamaño, persona que los subió, fecha y versión antes de modificar el archivo previsto.",
  "category": "files",
  "articleSlug": "search-distinguish-same-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/lib/listing/file-search-core.ts. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "distinguir resultados con el mismo nombre",
    "detalles de búsqueda avanzada de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "938d65b99bcd8075d529f6fa759e9fc5095f7ed37002ebd1e172acd6dfd21c57"
}
---
dosya permite el mismo nombre de archivo en carpetas distintas. Los resultados no muestran rutas completas: compara primero los metadatos y abre después la carpeta de destino o los detalles del visor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" alt="Mismo nombre: busca el nombre completo en el espacio de trabajo previsto, revisa carpetas y versiones y actúa solo sobre el archivo comprobado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Busca el nombre completo en el espacio de trabajo previsto, revisa las carpetas candidatas, coteja la carpeta y la versión y actúa solo sobre el archivo comprobado. <a class="workflow-map-full" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los resultados completos muestran tamaño, persona que subió el archivo y fecha de creación. Pulsar un resultado abre su carpeta. La cabecera compacta muestra tamaño y persona y limita el menú a cinco archivos: abre los resultados completos si hay más candidatos.

## Pasos

1. Confirma el espacio de trabajo activo y busca el nombre completo con extensión.
2. En los resultados, compara el tamaño, la persona que lo subió y la fecha de creación de cada archivo con el mismo nombre.
3. Abre un candidato para ir a su carpeta y lee la **ruta de navegación**.
4. En el visor, revisa la versión actual, el tamaño, la región de almacenamiento, la persona que lo subió y las fechas disponibles.
5. Repite con los demás candidatos hasta que la carpeta y la versión coincidan con el archivo previsto.
6. Usa **Renombrar**, **Mover**, **Compartir**, **Restaurar** o **Eliminar** solo cuando el visor y la ruta identifiquen el registro correcto.

La búsqueda usa fragmentos: filas que parecen exactas pueden ser coincidencias aproximadas. No todas las vistas muestran una etiqueta estable de propietario o ruta completa, y la lista normalmente no muestra los ID de archivo. La carpeta de destino y los detalles del visor son el contexto decisivo.

## Resultado esperado

Identificas el archivo por su espacio de trabajo, carpeta, metadatos y versión, no solo por el nombre repetido. Los demás registros homónimos no cambian.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Filtra la búsqueda por tipo de archivo](/files/search-file-type)
