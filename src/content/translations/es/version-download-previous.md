---
{
  "articleId": "hc-version-download-previous",
  "locale": "es",
  "revision": 1,
  "title": "Descarga una versión anterior de un archivo",
  "summary": "Descarga una versión anterior desde Detalles de archivo y verifica los metadatos y los bytes locales. Evita el enlace de cabecera del visor: descarga Última versión.",
  "category": "files",
  "articleSlug": "version-download-previous",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/components/file-detail-panel.tsx, apps/web/src/components/file-viewer.tsx y apps/api/src/pages/api/files/[id]/download.ts el 2026-10-14. No se consultó producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "descargar versión anterior",
    "operaciones del historial de versiones",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "cf8a4a231540ff0e79ad7e16b2b68af389b9be9e63d7844e143462630a5650d1"
}
---
Elegir una fila de archivo abre Detalles. En **Versiones**, cada versión tiene su icono de descarga: es la vía visible compatible para obtener bytes históricos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" alt="Mapa adaptado al tema: elegir un archivo, localizar la fila de Versiones, descargar una versión histórica permitida y comprobar la copia local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa sigue el control de descarga histórica de un archivo sin bloqueo completo. <a class="workflow-map-full" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, pulsa una vez la fila prevista para abrir detalles. Confirma el nombre, el indicador de versión actual, la carpeta y la vista previa antes de descargar.
2. Busca **Versiones**. Cada fila indica `vN`, tamaño, persona que la subió o **Desconocido**, tiempo relativo e icono de descarga; la actual aparece en verde.
3. Sin `full_lock` en el archivo, pulsa el icono de la fila histórica necesaria. El enlace lleva `?version=N`: pide esa fila, no el archivo actual.
4. Mantén la pestaña abierta mientras se comprueban pertenencia, acceso a Archivos, confinamiento, permiso de descarga, ocultación, bloqueos superiores y modo propio. El enlace no lleva el token `ut`: la descarga histórica de `full_lock` falla aunque hayas desbloqueado la vista previa.
5. Guarda con otro nombre local. El servidor usa el nombre de la nube; añade un sufijo como `-v2` para no sustituir otra descarga.
6. Compara el tamaño local en bytes con la fila elegida y ábrelo en una aplicación de confianza. Si la API devuelve `Version not found`, actualiza y confirma que aún exista esa versión.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Versiones de archivo con v3 Última versión y filas históricas seleccionables v2 y v1." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>La captura muestra las filas numeradas para elegir la versión anterior prevista. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Aviso de la cabecera del visor.** El visor completo permite elegir filas anteriores y examinar sus bytes sin procesar, pero su enlace **Descargar** no lleva parámetro de versión: descarga Última versión. Para una histórica, usa el icono de su fila en Detalles de Archivos.

**Límite del bloqueo completo.** Si puedes gestionar la protección, quita o cambia el bloqueo completo del archivo, descarga la fila histórica y restablece después la protección prevista. Sin ese permiso, la web actual no ofrece un enlace histórico compatible que lleve el token de desbloqueo.

**Qué cambia.** Los bytes descargados de la versión se contabilizan en la cuota de transferencia de salida aplicable. La descarga no restaura nada, ni crea versiones ni cambia el archivo en la nube.

## Resultado esperado

En un archivo apto, la copia local coincide en contenido y tamaño con la fila histórica elegida; el registro en la nube mantiene Última versión e historial intactos. Un archivo con bloqueo completo sigue bloqueado hasta que una persona autorizada cambie su protección.

## Guías relacionadas

- [Revisa el historial de versiones antes de descargar](/files/version-history)
- [Consulta los metadatos para verificar el archivo](/files/file-details)
