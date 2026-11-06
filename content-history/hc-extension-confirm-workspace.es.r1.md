---
{
  "articleId": "hc-extension-confirm-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Confirma la cuenta y el espacio de trabajo de la extensión",
  "summary": "Revisa el correo de la sesión y el destino Saving to antes de capturar y confirma en qué espacio de trabajo y carpeta se guardará el elemento en cola.",
  "category": "extension",
  "articleSlug": "extension-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/entrypoints/popup/components/Header.tsx, apps/extension/src/entrypoints/popup/components/DestinationRow.tsx, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/api/routes.ts. No se probó en producción el comportamiento de «Confirma la cuenta y el espacio de trabajo de la extensión»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "confirmar espacio de trabajo de extensión",
    "detalles de captura de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e3de61f49598016215fec4a7ffc7b1f33ad5be4b9405b0ff7bd8fa558def376"
}
---
La extensión muestra la identidad y el destino en dos lugares: el botón de cuenta del encabezado contiene el correo de la sesión y **Saving to** identifica el espacio de trabajo y la carpeta de la próxima captura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" alt="Cuatro paneles: leer el correo de Account, revisar Saving to, elegir el destino y verificar la fila de prueba completada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba que el perfil del navegador corresponde al correo de Account y verifica que la captura en cola usó el espacio de trabajo y la carpeta revisados. <a class="workflow-map-full" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Save to dosya** en el perfil del navegador que debe guardar la captura y lee el correo del botón **Account**.
2. Lee el valor de **Saving to**. Aparece como `<workspace> / <folder>`. Si no hay un destino guardado, el botón dice **Choose a folder**.
3. Pulsa la fila de destino. En **Choose a folder**, cambia de espacio de trabajo si aparece el selector, busca en la lista de carpetas y elige la prevista.
4. Si no hay una elección guardada, revisa la raíz seleccionada automáticamente. La extensión elige el primer espacio de trabajo no cifrado que cumpla los requisitos. No ofrece los de Vault.
5. Haz una captura de prueba sin datos sensibles. Cambiar después **Saving to** afecta a las capturas posteriores y no mueve la prueba ya en cola.
6. Abre su fila completada en **Recent saves** y confirma que la etiqueta de carpeta corresponde al espacio de trabajo y la carpeta elegidos en el paso 3.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya con la cuenta de la sesión, la fila Saving to y las acciones de captura." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>El correo identifica la cuenta de dosya; la etiqueta combinada Saving to identifica el destino. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La ventana muestra el correo previsto y `<workspace> / <folder>`, y la prueba completada se abre en ese destino. La elección se conserva al cerrar y volver a abrir la ventana.

Solo se conservan cinco destinos recientes. Si hay un único espacio de trabajo disponible, no hace falta mostrar un selector de espacios de trabajo en el selector de carpetas.

## Guías relacionadas

- [Guarda desde un navegador](/extension/save-from-browser)
- [Elige una carpeta de destino](/extension/extension-save-folder)
