---
{
  "articleId": "hc-media-compare-preview-details",
  "locale": "es",
  "revision": 1,
  "title": "Compara metadatos de vista previa y Detalles del archivo",
  "summary": "Compara nombre, tamaño, tipo y versión entre la vista previa y Detalles del archivo. Las dimensiones y la duración decodificadas son datos propios del visor.",
  "category": "files",
  "articleSlug": "media-compare-preview-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/stages/VideoStage.tsx y apps/web/src/components/file-detail-panel.tsx. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "comparar detalles y vista previa multimedia",
    "inspección de metadatos multimedia",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "da0945897711937d5402d855537db6d0bea402ada425988332ff45080909ec95"
}
---
Los metadatos de vista previa y **Detalles del archivo** responden a preguntas distintas. Compara primero la identidad compartida; dimensiones y duración son valores decodificados por el visor activo.

<figure class="help-screenshot"><a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp"><img src="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp" alt="Flujo en modo oscuro de cuatro pasos: Archivos, comparar metadatos de vista previa, verificar Detalles del archivo y actualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Las tarjetas muestran abrir un archivo multimedia, comparar nombre, ID, tamaño, tipo y fecha, revisar ambas vistas y reabrir el resultado. <a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué datos aporta cada vista**

El registro aporta nombre, tamaño en bytes, tipo, fechas y versión. El visor móvil de imagen puede añadir dimensiones naturales al decodificar; el de vídeo, duración al cargar el estado de reproducción. No son campos generales de la API de archivos ni datos que prometa el panel Detalles web.

## Pasos

1. En **Archivos**, elige el elemento exacto y anota el nombre, la carpeta y la versión actual antes de abrirlo.
2. Abre la vista previa y compara nombre, tipo legible, tamaño y fecha de creación con la lista. Espera la carga multimedia antes de valorar dimensiones o duración ausentes.
3. Abre **Detalles del archivo** en el cliente disponible y compara identidad, tamaño de almacenamiento, fechas y versión con el elemento previsualizado.
4. Las dimensiones y la duración son resultados del decodificador. Pueden faltar si el formato, la red o el decodificador de la plataforma no los aportan; eso solo no prueba corrupción del registro de archivo.
5. Si difieren campos compartidos, actualiza la lista y reabre la versión actual. Una vista anterior tras renombrar, reemplazar o cambiar de versión puede mostrar metadatos antiguos.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png en la vista previa web con Detalles a la derecha." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra la vista previa y Detalles reales del navegador para comparar identidad y metadatos de almacenamiento del archivo. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Resuelve las diferencias habituales**

El tamaño cuenta bytes guardados, no dimensiones de imagen ni duración de vídeo. Creación y modificación también responden a cosas distintas. En HEIC, el móvil puede decodificar una imagen derivada generada; sus dimensiones mostradas no prueban la cuadrícula de píxeles original.

Previsualizar no reescribe el archivo. Si abriste otra versión, vuelve al registro y elige expresamente la prevista; no subas un duplicado solo para forzar la actualización.

## Resultado esperado

Vista previa y detalles identifican el mismo archivo y versión actual con sus campos compartidos; dimensiones o duración solo aparecen si el visor correspondiente las decodifica.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Consulta los detalles](/files/file-details)
