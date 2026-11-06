---
{
  "articleId": "hc-extension-edit-save-name",
  "locale": "es",
  "revision": 1,
  "title": "Cambia el nombre de un elemento guardado desde el navegador",
  "summary": "Guarda con el nombre generado por la extensión, abre el archivo completado en dosya y usa Renombrar conservando la extensión del archivo tras subirlo.",
  "category": "extension",
  "articleSlug": "extension-edit-save-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/lib/capture/filename.ts, apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/rename.ts. No se probó en producción el comportamiento de «Cambia el nombre de un elemento guardado desde el navegador»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "editar nombre guardado por extensión",
    "detalles de captura de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "0903815c4e959d07599e1862bb3d3a46e2be8187d5b0f449cf8fcb10dac13038"
}
---
La extensión no ofrece un campo de nombre antes de subir. Guarda con el nombre generado, abre el archivo ya subido en dosya y cambia allí el nombre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" alt="Cuatro paneles: aceptar el nombre generado, abrir el ID del archivo completado, elegir Rename en dosya y comprobar el nuevo nombre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La extensión genera el nombre original. Cambia el del archivo completado en dosya y verifica su extensión, contenido y destino. <a class="workflow-map-full" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige el destino y guarda una vez la captura, selección o imagen web. No busques un campo de título previo: no existe.
2. Anota el nombre generado en **Recent saves**. Las capturas incluyen título y fecha y hora locales; las selecciones, título y `.txt`; las imágenes usan preferentemente el nombre de origen.
3. Espera a la marca de completado y pulsa el cuerpo de la fila para abrir el archivo exacto en dosya por su ID.
4. Abre el menú del archivo y elige **Renombrar**. Requiere el permiso `rename_files` del espacio de trabajo.
5. Introduce un nombre útil conservando la extensión prevista y confirma el diálogo **Renombrar**. La web indica **Renombrado** o **Error al renombrar**.
6. Abre de nuevo el archivo y verifica nombre, extensión, vista previa y destino sin crear otra captura.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya sin campo de nombre; muestra el destino y las acciones de captura." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>La extensión genera nombres automáticamente. Por eso, Renombrar se usa en dosya después de la subida. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La subida original sigue siendo un único archivo. Tras **Renombrar**, dosya muestra el nombre que has introducido. El contenido y el destino no cambian.

Si falta **Renombrar** o la API devuelve un error de permisos, pide a un administrador del espacio de trabajo un rol con `rename_files` o conserva el nombre generado.

## Guías relacionadas

- [Guarda desde un navegador](/extension/save-from-browser)
- [Elige una carpeta de destino](/extension/extension-save-folder)
