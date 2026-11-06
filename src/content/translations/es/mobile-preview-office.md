---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza un documento de Office en el móvil",
  "summary": "Previsualiza archivos de Office en el móvil mediante conversión a PDF del servidor. Conoce el límite de origen de 50 MiB y resuelve fallos de preparación o acceso.",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/stages/OfficeStage.tsx, apps/mobile/src/viewer/officePreview.ts, apps/mobile/src/viewer/useFilePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts. No se probó en producción; revisión pendiente de publicación. Comprobación concreta del código el 23/10/2026: se verificó que apps/mobile/src/files/fileUrl.ts y apps/mobile/src/viewer/useFilePreview.ts solicitan preview-pdf sin parámetro de versión histórica. Versiones del móvil ofrece restaurar, no elegir para vista previa. Se confirmaron límites de bytes de origen/PDF de 50 * 1024 * 1024 en apps/api/src/pages/api/files/[id]/preview-pdf.ts y apps/api/src/lib/onlyoffice/convert.ts. Se quitó la ilustración genérica examinada que repetía la unidad obsoleta 50 MB; se conservaron los pasos. Se mantiene la fecha original de revisión completa; no hubo conversión en producción.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "vista previa Office en el móvil",
    "Vistas previas de documentos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "c4433b46cb759bd6e9a96b6c617534e33f7bbe2246273024a8ec649a2f6c5994"
}
---
dosya móvil previsualiza archivos de Office compatibles pidiendo al servidor un PDF de la versión actual. El visor es de solo lectura; se edita en la web. No se convierten archivos con bloqueo completo, de solo lectura, ocultos o inaccesibles por otra causa.

Se admiten DOCX, XLSX y PPTX y las familias antiguas DOC, XLS y PPT que acepte el servicio. El origen no puede superar 50 MiB (52.428.800 bytes); el PDF convertido tiene el mismo límite de 50 MiB. La conversión actual puede guardarse en caché. La vista previa móvil pide la versión actual: abrir Historial de versiones no selecciona una anterior para verla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre un documento de Office, espera la conversión y resuelve fallos de tamaño o preparación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre el archivo de Office actual, espera su conversión a PDF y sigue las indicaciones de descarga o reintento si se detiene la preparación. <a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos** en el espacio de trabajo previsto y elige el documento por su nombre completo.
2. Si muestra un distintivo de bloqueo, usa una vía de descarga permitida. La conversión a PDF no acepta archivos de origen con bloqueo completo ni solo lectura, incluso tras superar la pantalla de contraseña móvil.
3. Espera mientras indica **Preparando vista previa…**. El móvil consulta cada 3 segundos y permite 20 intentos de preparación.
4. Cuando aparezca el PDF, recorre sus páginas y confirma un título o valor del documento de origen.
5. Si indica **Este archivo es demasiado grande para la vista previa. Descarga el archivo.**, usa la descarga: el origen o el PDF convertido superó 50 MiB.
6. Ante **No se puede previsualizar este tipo de archivo. Descarga el archivo.** o **No se pudo preparar la vista previa de este archivo.**, confirma el acceso y el formato. Descarga el original o reintenta cuando se recupere el servicio.

Un 503 indica una conversión en curso, no un documento dañado. Tras 20 consultas, cerca de un minuto más el tiempo de las solicitudes, el móvil deja de consultar e indica que tarda demasiado. Los formatos no compatibles tienen su propia indicación de descarga; los archivos ausentes, ocultos, bloqueados y otros fallos usan el mensaje de preparación genérico.

## Resultado esperado

El documento compatible se abre como PDF legible de su versión actual. Si no puede convertirse, el visor termina en un estado concreto de tamaño, tipo, tiempo de espera agotado o preparación, y deja el original disponible para descargar.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga en el móvil](/files/mobile-download-file)
