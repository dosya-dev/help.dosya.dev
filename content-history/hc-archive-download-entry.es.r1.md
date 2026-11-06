---
{
  "articleId": "hc-archive-download-entry",
  "locale": "es",
  "revision": 1,
  "title": "Descarga una entrada de archivo comprimido",
  "summary": "Descarga un archivo apto de un comprimido ZIP, ISO o IMG sin cambiar el archivo comprimido almacenado y respetando los controles de solo lectura.",
  "category": "files",
  "articleSlug": "archive-download-entry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/files/download-gate.ts y apps/api/src/lib/container/refusals.ts. No se repitieron pruebas en producción.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "descargar entrada de archivo comprimido",
    "herramientas de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2785e5d77e33de1a6b46b05ef77a86d1b975e62bb79e90fe8a0a1f0d3d0d158c"
}
---
Descarga un elemento si no necesitas todo el ZIP o toda la imagen de disco. La operación transmite la entrada elegida del directorio central sin cambiar el archivo comprimido almacenado en dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" alt="Descarga de una entrada de archivo comprimido: elige un archivo por índice y comprueba la copia local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige la fila exacta del archivo comprimido, usa su descarga y valida el archivo local resultante en vez de descargar todo el contenedor. <a class="workflow-map-full" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos

- La entrada debe ser un archivo STORE o DEFLATE. No se transmiten carpetas ni elementos cifrados o con métodos no compatibles.
- El archivo comprimido debe seguir visible y superar el control para copiar bytes. La ruta de entrada no comprueba aparte el permiso `download_files` del rol; rechaza el comprimido de solo lectura y cualquier carpeta superior bloqueada por solo lectura, bloqueo u ocultación.
- El navegador usa su ubicación de descarga configurada. La aplicación de escritorio abre el diálogo de guardado del sistema y solicita el índice de la entrada, no todo el comprimido.

## Pasos

1. Abre el archivo comprimido desde **Archivos** y despliega el directorio del elemento.
2. Elige la fila y compara el nombre mostrado y el tamaño sin comprimir con lo que quieres recibir.
3. Elige **Descargar** en la cabecera de la entrada. Si el formato no tiene visor integrado, usa **Descargar este archivo** en la tarjeta alternativa.
4. En el escritorio, elige un destino local en el diálogo del sistema. En la web, espera a que termine la descarga del navegador.
5. Abre el elemento guardado con una aplicación local adecuada. Verifica el nombre, el tamaño y el contenido antes de borrar o cambiar el archivo comprimido de origen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Contenido de imagen elegido para verificar que una entrada descargada del archivo comprimido coincide con su nombre y contenido visual." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Si es un archivo visual, compara la descarga con la vista previa y el pie de nombre y tamaño dentro del visor del archivo comprimido. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Rechazos y recuperación

La descarga incluye `dl=1`, que aplica el control de copia de bytes tras superar las reglas de vista previa del archivo comprimido. Si el bloqueo propio es solo lectura, devuelve **This file is view-only and cannot be downloaded** con 403. Una carpeta superior bloqueada se oculta con **File not found** y 404. Retira el bloqueo completo pertinente o pide a un administrador que cambie el bloqueo, la ocultación o el acceso a carpetas. Reabrir la misma URL no evita los controles.

Otras respuestas del servidor distinguen el fallo:

- **That entry is a folder, not a file.** indica que el índice elegido nombra un directorio.
- **This entry is password-protected.** indica que dosya no puede descifrarlo.
- **This entry uses … compression, which is not supported.** indica el método no compatible.
- **No such entry in this archive.** puede aparecer si la versión y el índice ya no corresponden.
- **Archive not found in storage.** indica que existen los metadatos, pero no se pueden leer los bytes del archivo comprimido.

La descarga se contabiliza y sus límites de transferencia se aplican según el tamaño sin comprimir de la entrada antes de transmitir. Si lo impide un límite de uso, transferencia de salida o simultaneidad, espera a que termine una transferencia activa o resuelve el límite de la cuenta y reintenta. Un archivo local parcial no está verificado: bórralo y vuelve a descargar.

## Resultado esperado

Se crea un único archivo local del índice elegido. El contenido coincide con el listado y la vista previa; el archivo comprimido en la nube, su historial de versiones y todas las demás entradas siguen intactos.

## Guías relacionadas

- [Examina archivos comprimidos](/files/archive-preview)
- [Previsualiza archivos](/files/preview-files)
