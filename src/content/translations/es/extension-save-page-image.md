---
{
  "articleId": "hc-extension-save-page-image",
  "locale": "es",
  "revision": 1,
  "title": "Guarda una imagen concreta de una web en dosya",
  "summary": "Elige el destino, usa Save image to dosya en la página, concede permiso al origen solo si se solicita y verifica la imagen completada.",
  "category": "extension",
  "articleSlug": "extension-save-page-image",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx. No se probó en producción el comportamiento de «Guarda una imagen concreta de una web en dosya»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "guardar imagen web con extensión",
    "detalles de captura de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "058be25f21659fed0234c32be4ea70a47baafd291fb0bd0bdf0483bbc22ef655"
}
---
Una imagen web se guarda desde su menú de clic derecho con el destino ya guardado en la extensión. Esa acción no muestra una vista previa ni un selector de destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" alt="Cuatro paneles: configurar Saving to, elegir Save image to dosya, revisar todos los servidores del aviso de permisos y comparar la imagen completada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige el destino antes de usar el menú contextual, revisa todos los servidores bloqueados que aparecen juntos y verifica la imagen resultante. <a class="workflow-map-full" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Save to dosya** y configura **Saving to** antes de volver a la página.
2. Haz clic derecho en la imagen exacta y elige **Save image to dosya**. El navegador pide de inmediato al proceso en segundo plano que obtenga ese original y lo ponga en cola.
3. Si se bloquea la descarga directa, abre la extensión y revisa cada servidor separado por comas en **A site blocked saving an image**. **Allow** solicita juntos todos los orígenes HTTP(S) del aviso. Descártalo con **Not now** si alguno no es el esperado.
4. Espera a que se complete la subida de la fila existente. Una imagen que supere el límite de 50 MiB se detiene con **Larger than 50 MB**. **Not now** deja fallida una fila bloqueada.
5. Lee el nombre generado. dosya prefiere un segmento final válido de la URL de imagen. Si no lo hay, combina el título de la página con una extensión deducida del tipo de contenido.
6. Abre la fila completada de **Recent saves** y compara las dimensiones y el contenido visible con el original elegido.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya con el destino elegido antes de guardar una imagen desde el menú contextual." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>La extensión aporta el destino guardado; el menú contextual de la página aporta el origen de la imagen. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila completada abre un archivo de imagen en el destino elegido antes. El permiso opcional solo abarcó los servidores revisados del aviso, sin conceder acceso a todos los sitios al instalar la extensión.

Si lo guardado no coincide con el elemento visual, el sitio puede ofrecer un origen adaptable o protegido. Compara el archivo completado antes de borrar o repetir la captura.

## Guías relacionadas

- [Guarda desde un navegador](/extension/save-from-browser)
- [Elige una carpeta de destino](/extension/extension-save-folder)
