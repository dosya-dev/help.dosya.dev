---
{
  "articleId": "hc-file-origin-details",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba de dónde procede un archivo",
  "summary": "Interpreta Origen, quién subió el archivo, las fechas, la región y la cuenta de importación, y conoce cómo copiar cambia el evento de creación registrado.",
  "category": "files",
  "articleSlug": "file-origin-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-detail-panel.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-columns.tsx y apps/api/src/pages/api/files/[id]/copy.ts el 2026-10-14. No se consultaron metadatos de producción.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "detalles del origen de archivo",
    "detalles y copia de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "31776e56b0e98004fb403afc877a2092603a8addd9ad48a00828af17170689f0"
}
---
**Origen** identifica el cliente o protocolo que creó el registro actual del archivo. Es un metadato operativo útil, pero no una cadena de custodia permanente ni su carpeta anterior.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" alt="Mapa en modo claro y oscuro: abrir Detalles, revisar el origen, la persona que subió el archivo y la fecha de creación, y comprobar la vía de incorporación prevista." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa adaptado al tema muestra los campos para investigar cómo entró un archivo en dosya. <a class="workflow-map-full" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Etiquetas disponibles.** **Detalles** del visor siempre muestra **Tamaño**, **Tipo**, **Región**, **Subido por**, **Creado** y **Modificado**. **Origen** solo aparece con un valor guardado; **Sincronizado**, solo en archivos sincronizados. El panel de Archivos puede añadir **Origen** y **Cuenta** de importación. **Información** incluye ubicación y versión, pero no el campo general Origen.

## Pasos

1. Abre la vista previa y elige **Detalles**. Confirma el nombre y el ID del archivo para no inspeccionar una copia homónima.
2. Lee **Origen**, si aparece, junto a **Subido por**, **Creado** y **Modificado**. Los valores guardados se muestran como **Web**, **Aplicación de escritorio**, **Móvil**, **CLI**, **WebDAV**, **S3**, **FTP** o **Importación**. El visor omite la fila sin origen guardado; con un valor desconocido no vacío muestra `-`, igual que la columna Origen de Archivos con valores ausentes o desconocidos.
3. En archivos importados, abre los detalles de Archivos y compara **Origen** y **Cuenta**: identifican la conexión de importación, aparte del origen general.
4. Compara **Región** y **Sincronizado** solo para lo que indican: no revelan la carpeta anterior ni quién creó originalmente los bytes fuera de dosya.
5. Una copia registra el cliente que la copió como Origen y al usuario actual como autor de la subida, aunque pueda conservar internamente fechas originales y hash del contenido.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png en el visor con Detalles de tamaño, tipo, región, persona que la subió, creación, modificación y Origen: Web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra el panel exacto para interpretar la incorporación del archivo y los detalles de su registro actual. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**No deduzcas una procedencia que no se acredita.** Origen no identifica al remitente de un enlace, ni demuestra la propiedad del contenido, ni conserva todos los saltos de transferencia ni registra movimientos. Mover un archivo solo cambia la referencia de carpeta y conserva el origen; copiar crea un registro y un evento de incorporación nuevos.

**Falta el campo o hay un guion.** Sin fila en la vista previa, no hay origen guardado. Un guion en la tabla de Archivos puede ser un valor ausente o desconocido para el mapa de etiquetas actual. Investiga con **Origen** y **Cuenta** de importación, persona que lo subió, fechas, pruebas de auditoría o registros del cliente original.

## Resultado esperado

Identificas la categoría de cliente compatible que creó el registro y la distingues de quien subió el archivo, de la conexión de importación, la región de almacenamiento, la sincronización y el historial de carpetas.

## Guías relacionadas

- [Abre la vista previa para ver los detalles completos](/files/preview-files)
- [Organiza un archivo sin cambiar su registro de origen](/files/organize-files)
