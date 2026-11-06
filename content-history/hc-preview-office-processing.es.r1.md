---
{
  "articleId": "hc-preview-office-processing",
  "locale": "es",
  "revision": 1,
  "title": "Espera a que termine el procesamiento de una vista previa de Office",
  "summary": "Interpreta el procesamiento de Office, espera los dos reintentos de la web o las veinte consultas del móvil y elige Descargar si no termina la conversión.",
  "category": "files",
  "articleSlug": "preview-office-processing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/web/src/components/office-preview.tsx, apps/mobile/src/viewer/officePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "procesamiento de vista previa de Office",
    "Solucionar problemas de vista previa de archivos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "cb99cf9863553b3f2d8c9bbbbb4749a161c2165e47069041fffe31044bf7b177"
}
---
**Preparando vista previa…** indica que otra conversión mantiene bloqueada esa versión del archivo. Mientras dure el bloqueo, el servidor devuelve 503 con **Retry-After: 3**. Es un estado temporal; no te pide que vuelvas a subir el documento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" alt="Procesamiento de Office: mantén abierta la versión durante los reintentos limitados, vuelve a abrirla al caducar el bloqueo de conversión y descarga el archivo e indica la alternativa exacta si se repite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procesamiento de Office: mantén abierta la versión durante los reintentos limitados, vuelve a abrirla al caducar el bloqueo de conversión y descarga el archivo e indica la alternativa exacta si se repite. <a class="workflow-map-full" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La web hace una solicitud inicial y dos reintentos. El móvil consulta cada 3 segundos, hasta 20 intentos, conforme al bloqueo de conversión del servidor de 60 segundos. Sustituir el archivo repetidamente en ese intervalo crea una versión nueva y otra clave de conversión.

## Pasos

1. Mantén el visor abierto en la versión deseada mientras aparezca **Preparando vista previa…**.
2. No subas otro archivo con el mismo nombre solo para reiniciar el procesamiento: crearía otra versión.
3. En la web, deja que terminen la solicitud inicial y los dos reintentos programados; en el móvil, espera a que concluya el ciclo de consultas cada 3 segundos.
4. Cuando aparezca la vista previa PDF de Office, confirma la versión y un contenido conocido del documento.
5. Si la web vuelve a la tarjeta del archivo o el móvil indica que la vista previa tarda demasiado, cierra y vuelve a abrir una vez cuando haya caducado el bloqueo de conversión.
6. Usa **Descargar** si otro intento da la misma alternativa e indica la versión, el tamaño y el formato del archivo y el mensaje exacto.

Un archivo de origen de más de 50 MB devuelve `too_large` sin conversión. Un formato no compatible devuelve 415. Los fallos del servicio de conversión devuelven 502 y la interfaz muestra la alternativa, sin consultar indefinidamente. El PDF de la versión actual solo se guarda en caché tras una conversión correcta: un fallo no sustituye el original de Office.

## Resultado esperado

El procesamiento muestra un PDF de la misma versión del archivo o se detiene tras los intentos limitados con el original aún disponible para descargar. El flujo no crea otra versión solo para eliminar un bloqueo temporal de conversión.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Gestiona las vistas previas no compatibles](/files/preview-unsupported-download)
