---
{
  "articleId": "hc-media-preview",
  "locale": "es",
  "revision": 1,
  "title": "Usa los controles de vista previa de imagen, audio y vídeo",
  "summary": "Previsualiza imágenes, audio y vídeo en dosya, usa sus controles reales, conoce los límites del navegador y resuelve problemas sin cambiar los originales.",
  "category": "files",
  "articleSlug": "media-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-preview-image.tsx, apps/web/src/lib/helpers.ts y apps/mobile/src/viewer/useFilePreview.ts. No se probó la entrega de vistas previas de producción ni se actuó allí. Comprobación puntual el 2026-10-23 con apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts y packages/video-player/src/player.ts: el vídeo web actual usa controles de dosya, saltos de diez segundos, velocidad y marcadores de comentarios, no los controles nativos del navegador. La descarga de cabecera sigue apuntando a la versión actual; las históricas usan enlaces de filas de versión. Se conserva la fecha original de revisión integral; no se actuó sobre medios de producción.",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "vista previa de imagen",
    "vista previa de vídeo",
    "vista previa de audio",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5a470505b6a9468ad51ad1e05384eebca51f22220f7d06c064b28e4ec0e6545"
}
---
dosya previsualiza archivos multimedia sin sustituir sus bytes. Puede leer el original o una miniatura generada; reproducir, ampliar, cambiar de posición o de panel no crea una versión nueva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" alt="Visor multimedia: zoom de imagen, vídeo en navegador, controles de audio y descarga del archivo original como alternativa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa los controles del tipo multimedia actual y Descargar si el navegador no puede decodificar el formato guardado. <a class="workflow-map-full" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre **Archivos** en el espacio de trabajo del contenido. El ámbito de carpeta, la ocultación y la contraseña de **bloqueo completo** siguen controlando el acceso a los bytes.
- Confirma el nombre del archivo, la extensión, el tamaño y la versión. El visor puede abrir una anterior desde **Versiones**: no siempre muestra los últimos bytes.
- La reproducción depende del contenedor y códec. Se reconocen PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC y HEIF; reconocer audio o vídeo no garantiza decodificarlos en todos los navegadores.

## Pasos

1. Selecciona un archivo multimedia en **Archivos** para abrir el visor a pantalla completa. Usa **Archivo anterior** y **Archivo siguiente** o flechas izquierda/derecha para recorrer los archivos cargados.
2. En imágenes, usa **Alejar**, **Acercar** y **Ajustar a la pantalla**. El zoom web de escritorio va del 25 % al 300 % en pasos de 25 puntos; **Ajustar a la pantalla** vuelve al 100 %. Estos controles se ocultan en pantallas estrechas.
3. En vídeo, usa los controles de reproducir/pausar, línea temporal, volumen, velocidad y pantalla completa de dosya. Hay saltos de diez segundos atrás y adelante. Se reproduce automáticamente si el navegador lo permite.
4. En audio, usa **Reproducir** o **Pausar**, posición, saltos de 15 segundos, volumen y velocidad. Con más de 80 MiB no se analiza la forma de onda, pero queda un deslizador de posición.
5. Abre **Detalles** para comprobar tipo, región, persona que lo subió y tamaño. **Descargar** de la cabecera descarga la versión actual; elegir una anterior no cambia el enlace. Para bytes históricos, usa el icono de su fila en Detalles de Archivos.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Archivo PNG compatible abierto en dosya con la imagen centrada junto al panel Detalles." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La imagen mantiene visibles el nombre y los metadatos; el zoom solo cambia lo mostrado en pantalla. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Fallos de decodificación y privacidad

Si falla la decodificación de vídeo, dosya indica **Este navegador no puede decodificar este vídeo. Descárgalo y ábrelo en un reproductor como VLC, que lo decodifica todo.** Para audio usa **Este navegador no puede decodificar este formato de audio. Descarga el archivo para reproducirlo en otra aplicación.** Si falla la miniatura HEIC, muestra el icono de archivo sin cambiar el original.

La vista previa usa tu sesión iniciada. Descargar crea una copia local fuera de los controles de almacenamiento de dosya: eliminar, revocar o reemplazar en la nube después no la retira. **Editar** modifica aparte y puede subir otra versión; déjalo cerrado si solo inspeccionas.

## Resultado esperado

El archivo no cambia mientras el visor compatible responde a zoom, posición o reproducción. Si no puede decodificar, ofrece descarga expresamente en vez de una vista vacía indefinida.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Descarga archivos](/uploading/download-files)
