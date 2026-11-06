---
{
  "articleId": "hc-extension-capture-visible-page",
  "locale": "es",
  "revision": 1,
  "title": "Captura la parte visible de una página con la extensión",
  "summary": "Captura el área visible del navegador, identifica el rechazo de subidas de más de 50 MiB y verifica el PNG completado desde Recent saves.",
  "category": "extension",
  "articleSlug": "extension-capture-visible-page",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/capture/screenshot.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/background.ts, apps/api/src/pages/api/upload/file.ts. No se probó en producción el comportamiento de «Captura la parte visible de una página con la extensión»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "capturar página visible con extensión",
    "detalles de captura de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "2dfa8bd9f4f17e039104da1de783b5621a53f1e6c4ed1f13785ff39552dcd2c6"
}
---
La captura guarda exactamente el área visible del navegador cuando eliges **Save visible screenshot**. La extensión pone el PNG en cola de inmediato. Prepara la página antes de guardarla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" alt="Cuatro paneles: preparar el área visible, confirmar Saving to, elegir Save visible screenshot y leer el rechazo que exige una subida reanudable al superar 50 MiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prepara el área visible y el destino, captura una vez y distingue el rechazo por exceso de tamaño de un PNG completado. <a class="workflow-map-full" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Cierra menús, avisos de cookies, datos de cuenta o capas privadas que no deban salir en la imagen. Desplázate hasta el área exacta que quieres conservar.
2. Abre **Save to dosya** y lee el correo de la cuenta y el espacio de trabajo y la carpeta de **Saving to**. Usa **Choose a folder** antes de capturar si el destino es incorrecto.
3. Elige **Save visible screenshot**. La ventana muestra **Cmd Shift S** en macOS y **Ctrl Shift S** en los demás sistemas, pero el atajo guarda primero el texto seleccionado. Usa el botón si hay texto seleccionado en la página.
4. Espera a que termine la captura en cola en lugar de repetir la captura. La ruta de una sola solicitud rechaza PNG de más de 50 MiB con **Files over 50 MB use /api/upload/init and the resumable upload**. Una página restringida indica **This page cannot be captured**.
5. Busca el PNG generado en **Recent saves**. Su nombre sigue `<page title> YYYY-MM-DD HH.MM.png`; los caracteres no válidos se sustituyen por guiones y un título inutilizable pasa a `untitled`.
6. Abre la fila completada y compara el PNG guardado con el área preparada. Las notificaciones también pueden indicar **Saved to dosya**, pero en Safari la verificación se hace en la ventana de la extensión.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya con el destino Saving to y la acción para capturar el área visible." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>La ventana pone en cola el área visible directamente. No muestra una vista previa aparte de la captura. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El PNG completado se abre desde **Recent saves** en el destino elegido antes de capturar. Solo contiene el área visible, usa el nombre generado con fecha y hora y tiene un único registro en la cola.

Si la fila indica **Waiting for network**, deja la captura en cola. Usa **Retry now** en esa fila tras un fallo definitivo, en lugar de crear otra captura.

## Guías relacionadas

- [Guarda desde un navegador](/extension/save-from-browser)
- [Elige una carpeta de destino](/extension/extension-save-folder)
