---
{
  "articleId": "hc-preview-office-document",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza un documento de Office en dosya",
  "summary": "Abre un documento de Office compatible como PDF convertido en la web, usa el editor si tienes permiso y conoce los límites de tamaño del origen y del resultado.",
  "category": "files",
  "articleSlug": "preview-office-document",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/office-preview.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/formats.ts. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "previsualizar documento de Office",
    "vistas previas de documentos y datos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "4ac983cd0765d0bcd0c8604b813ab5dc0fc5471bfb144bb0c9d378b81e426c0e"
}
---
El visor web de Archivos convierte documentos de Office compatibles a PDF bajo demanda. DOCX, XLSX y PPTX se editan en ONLYOFFICE; DOC, XLS, PPT, ODT, ODS, ODP y RTF también tienen conversión de solo lectura. Los CSV se abren primero en la tabla de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" alt="Office web: abre un archivo compatible, espera a ver Cargando o Preparando vista previa, lee el PDF convertido y usa Abrir en el editor o Descargar cuando proceda." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre un archivo de Office compatible, espera a ver Cargando o Preparando vista previa, lee el PDF convertido y usa Abrir en el editor o Descargar cuando proceda. <a class="workflow-map-full" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El archivo de origen tiene un máximo de conversión de 50 MB; la web no integra PDF convertidos mayores de 20 MB. La vista corresponde a la versión elegida. El resultado actual se guarda en caché; una versión anterior se convierte temporalmente.

## Pasos

1. Abre un archivo de Office desde **Archivos** y verifica el nombre y la versión en el visor.
2. Espera mientras indica **Cargando vista previa…** y, si ya se está convirtiendo, **Preparando vista previa…**.
3. Lee un encabezado, valor de hoja de cálculo o título de diapositiva para confirmar la versión.
4. Usa la barra del PDF para navegar por páginas: la vista no edita el documento de origen.
5. Elige **Abrir en el editor** si el formato y los permisos admiten edición; guardar crea otra versión.
6. Si aparece la tarjeta del archivo, pulsa **Descargar** y abre el original en una aplicación de Office compatible.

La web reintenta dos veces una respuesta 503 y usa **Retry-After** o 3 segundos por defecto. Cualquier fallo de obtención, respuesta sin éxito, archivo de origen mayor de 50 MB o PDF de más de 20 MB muestra la tarjeta alternativa. Los archivos de origen de solo lectura o bloqueados no se convierten en derivados conservados.

## Resultado esperado

El documento compatible y accesible se muestra como PDF legible de la versión elegida. Editar es una acción expresa aparte; los fallos de tamaño, acceso o conversión conservan la vía Descargar para el original.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Revisa un archivo comprimido](/files/archive-preview)
