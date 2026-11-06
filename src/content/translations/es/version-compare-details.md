---
{
  "articleId": "hc-version-compare-details",
  "locale": "es",
  "revision": 1,
  "title": "Compara versiones del historial de un archivo",
  "summary": "Antes de restaurar, compara el número, la marca Última versión, la fecha y hora exactas, el tamaño, quién la subió y la vista previa; conoce qué datos no muestra el historial.",
  "category": "files",
  "articleSlug": "version-compare-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts y apps/api/src/pages/api/files/[id]/versions/restore.ts el 2026-10-14. No se consultó producción; revisión pendiente de publicación. Comprobación puntual el 2026-10-23: apps/api/src/pages/api/files/[id]/versions.ts y versions.folder-lock.unit.test.ts confirman el control de bloqueo de carpeta superior y la ausencia de un control separado de metadatos por bloqueo propio del archivo. Se distinguió historial y acceso a bytes. Se conserva la fecha original de revisión integral; no se actuó en producción.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "comparar detalles de versiones",
    "operaciones del historial de versiones",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "9c94e90000fbdae2d96afa2999e6823a3cb4ce2f8cf0df75191c72a656b270d7"
}
---
**Versiones** del visor muestra el historial de más reciente a más antiguo. Cada fila indica número de versión, tamaño en bytes, fecha y hora locales y persona que la subió si existe; solo la fila actual superior lleva **Última versión**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" alt="Mapa adaptado al tema: abrir Versiones, comparar filas numeradas, previsualizar una anterior y volver a Última versión sin restaurar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo compara los metadatos y controles de vista previa disponibles en el inspector actual. <a class="workflow-map-full" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la vista previa del archivo y muestra el inspector; si el área visible tiene ancho de móvil, abre el panel inferior.
2. Elige **Versiones**. Su recuento incluye la primera versión implícita aunque el archivo intacto no tenga una fila histórica en la base de datos.
3. Compara `vN`, el tamaño, la fecha, la hora y la persona que la subió. No hay resumen de cambios, suma de comprobación, nombre por versión ni comparación en paralelo.
4. Pulsa una fila anterior para previsualizar sus bytes. Con varias versiones, usa ↑ y ↓; la elegida queda marcada como activa.
5. Compara el contenido con **Última versión**. Los comentarios pueden vincularse a una versión, pero la fila no los resume.
6. Si solo comparabas, vuelve a la fila superior **Última versión**. Pulsa **Restaurar** solo para crear una versión actual nueva con bytes anteriores.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Versiones de meeting-notes.txt con v3 Última versión, v2 y v1: tamaños, fechas y horas, persona que las subió y botones Restaurar." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>La captura muestra todos los campos disponibles para elegir entre tres versiones. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Acceso.** Listar el historial exige pertenencia al espacio de trabajo, acceso a Archivos, ámbito de carpeta y visibilidad. Una carpeta superior con bloqueo completo impide verlo hasta que el solicitante la desbloquee. La ruta de versiones no controla aparte los metadatos por el bloqueo completo propio del archivo; previsualizar o descargar bytes sigue las reglas de acceso a datos.

## Resultado esperado

Identificas la versión por número, fecha y hora, tamaño, persona que la subió y contenido realmente previsualizado, sin cambiar Última versión hasta restaurar deliberadamente.

## Guías relacionadas

- [Usa el flujo completo del historial de versiones](/files/version-history)
- [Revisa los metadatos actuales del archivo](/files/file-details)
