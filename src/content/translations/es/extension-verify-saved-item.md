---
{
  "articleId": "hc-extension-verify-saved-item",
  "locale": "es",
  "revision": 1,
  "title": "Verifica en dosya lo guardado con la extensión",
  "summary": "Abre la fila completada de Recent saves por su ID exacto y verifica el nombre generado, el destino, el tipo de archivo y el contenido capturado en dosya.",
  "category": "extension",
  "articleSlug": "extension-verify-saved-item",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/store/items.ts, apps/extension/src/lib/capture/selection.ts. No se probó en producción el comportamiento de «Verifica en dosya lo guardado con la extensión»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "verificar elemento guardado con extensión",
    "detalles de captura de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "c129ddfe8645624a268e195e75f53a1a0bbdd03e92b305545f2b8ac6f03752bd"
}
---
La fila completada de **Recent saves** es la confirmación más fiable de la extensión: abre el archivo de dosya con el ID exacto devuelto por la subida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" alt="Cuatro paneles: buscar la fila completada, abrir el archivo por su ID exacto, comparar los píxeles capturados y compartir solo tras verificar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la fila completada de Recent saves para comprobar el objeto exacto guardado antes de copiar un enlace o darlo por válido. <a class="workflow-map-full" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la ventana de la extensión y busca el nombre en **Recent saves**. Una fila completada tiene una marca verde en lugar de un mensaje de reintento.
2. Lee su etiqueta de carpeta y el tiempo transcurrido desde que se guardó. Selecciona el cuerpo de la fila. dosya abre `app.dosya.dev/files?view=<fileId>` para ese resultado exacto.
3. Confirma el destino y el nombre generado. Las capturas terminan en `.png`, las selecciones en `.txt` y las imágenes web usan el tipo de origen o el inferido.
4. Para una captura, compara los píxeles guardados con el área visible capturada entonces. El PNG no contiene un registro aparte de la URL de origen.
5. Para una selección, verifica `Title:`, `Source:`, el separador en blanco y el texto elegido. Para una imagen, compara las dimensiones y el contenido guardados.
6. Conserva el archivo si todo coincide. Usa **Copy link** solo tras verificarlo: crear o copiar un enlace para compartir no valida los bytes guardados.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya cuyas filas de Recent saves identifican las subidas completadas y sus destinos." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Una fila completada abre el archivo por su ID y evita confusiones con nombres repetidos o generados. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila completada abre un archivo cuyo nombre, tipo, carpeta y contenido coinciden con el método de captura. El enlace con su ID exacto sirve como confirmación de la subida.

La ventana muestra solo las diez filas más recientes. Los registros locales se conservan 30 días y los datos binarios asociados a filas fallidas se eliminan tras siete días.

## Guías relacionadas

- [Guarda desde un navegador](/extension/save-from-browser)
- [Elige una carpeta de destino](/extension/extension-save-folder)
