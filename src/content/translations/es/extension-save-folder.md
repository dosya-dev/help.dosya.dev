---
{
  "articleId": "hc-extension-save-folder",
  "locale": "es",
  "revision": 1,
  "title": "Elige dónde guarda archivos la extensión del navegador",
  "summary": "Elige un espacio de trabajo y una carpeta accesibles, entiende dónde se crean las carpetas nuevas y prueba el destino antes de capturar contenido privado.",
  "category": "extension",
  "articleSlug": "extension-save-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, DestinationRow.tsx, state.ts, lib/store/prefs.ts y lib/background/handlers.ts: etiquetas del selector, cinco destinos recientes, caché de una hora, carpeta superior al crear y destino fijado por captura. Solo se usaron pruebas del repositorio local; no se hizo ninguna solicitud en producción.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save",
    "hc-extension-destination-missing"
  ],
  "keywords": [
    "carpeta de destino de la extensión del navegador",
    "destino Saving to",
    "elegir carpeta de almacenamiento en la nube",
    "espacio de trabajo de extensión",
    "crear carpeta desde extensión"
  ],
  "sourceRevision": 6,
  "sourceHash": "81d9fa0be69670c1890e5c6c3b3cf38929e21384a6099d00556e3c028f355094"
}
---
La fila **Saving to** determina dónde se sube cada nueva captura del navegador. Elige el destino antes de capturar: cambiarlo después no mueve un archivo en cola ni completado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" alt="Selección de destino con la fila Saving to, el selector de espacios de trabajo, la búsqueda de carpetas y una captura de prueba en la carpeta elegida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre <strong>Saving to</strong>, elige el espacio de trabajo y la carpeta y confirma la elección con una captura pequeña que puedas encontrar allí. <a class="workflow-map-full" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué muestra el selector

La extensión lista los espacios de trabajo normales disponibles para la cuenta conectada; excluye los de Vault. Si hay más de uno, añade un selector de espacios de trabajo. En la primera conexión usa la raíz del primer espacio de trabajo disponible hasta que elijas una carpeta.

En **Recent**, conserva hasta cinco destinos elegidos, empezando por el más reciente. **Folders** contiene el árbol del espacio de trabajo actual y **Search folders** busca por nombre sin distinguir mayúsculas. Los resultados pueden permanecer en caché una hora, por lo que una carpeta creada desde otra aplicación puede tardar en aparecer.

## Pasos: elige un destino existente

1. Abre **Save to dosya** desde la barra del navegador y verifica el correo de la cuenta.
2. Pulsa el botón de carpeta junto a **Saving to**.
3. Elige el espacio de trabajo previsto si aparece el selector.
4. Escribe parte del nombre en **Search folders** o explora la lista bajo **Folders**.
5. Elige la carpeta exacta. El selector se cierra y la fila de destino pasa a `Workspace / Folder`.
6. Captura una muestra sin datos sensibles, espera a la marca verde en **Recent saves** y elige la fila completada para abrir el archivo guardado.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya: Saving to muestra el espacio de trabajo y la carpeta elegidos sobre los controles de captura." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>La ruta junto a <strong>Saving to</strong> es el destino de la próxima captura, selección de texto o imagen guardada. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Crea una carpeta desde la extensión

Introduce un nombre en **New folder here** y pulsa el botón más. El rol de la cuenta en el espacio de trabajo debe permitir crear carpetas.

La ubicación depende del espacio de trabajo elegido:

- Si sigues en el mismo espacio de trabajo del destino actual, la carpeta nueva se crea dentro de ese destino.
- Si cambias a otro espacio de trabajo, se crea en la raíz de ese espacio.

La carpeta nueva pasa de inmediato a **Saving to** y se borra la caché de su espacio de trabajo para que la lista actualizada la incluya. Crearla no cambia de sitio las capturas anteriores.

## Reglas de destino para el trabajo en cola

La extensión registra el espacio de trabajo y la carpeta al capturar. Si cambias el destino mientras espera una subida, esa captura se sigue subiendo a su carpeta original. Solo las capturas posteriores usan el nuevo destino.

Los elementos completados muestran la carpeta bajo el nombre. La ventana muestra hasta 10 filas recientes. Usa **Open dosya** si necesitas la lista completa de archivos, en lugar de depender de esta vista breve de actividad.

## Resultado esperado

La ruta de destino indica el espacio de trabajo y la carpeta elegidos. Una captura de prueba se guarda en esa ubicación exacta y lo capturado antes del cambio mantiene el destino registrado anteriormente.

## Corrige una carpeta ausente o inutilizable

**No aparece una carpeta recién creada.** Si la creaste desde el selector, ciérralo y ábrelo cuando acabe la creación. Si la hiciste en otra aplicación, el árbol en caché puede seguir vigente hasta una hora.

**El botón más no crea la carpeta.** Confirma que tu rol permite crear carpetas. El servidor devuelve **You don't have permission to create folders** si falta ese permiso. Un propietario o administrador puede concederlo o crear el destino por ti.

**La fila de prueba indica You don't have upload permission in this workspace.** Ver la carpeta no concede permiso para subir archivos. Pídeselo a un administrador o elige un espacio de trabajo donde tu rol ya lo tenga.

**La subida indica Destination folder not found.** La carpeta se eliminó, se ocultó para tu rol o dejó de estar disponible. Vuelve a **Saving to**, elige una carpeta vigente y haz otra captura. Reintentar la fila antigua sigue usando su destino registrado.

**La lista está vacía tras conectar.** Comprueba el correo y que la cuenta pertenezca a un espacio de trabajo normal. Una cuenta que solo tenga Vault no dispone de destinos válidos para la extensión.

## Guías relacionadas

- [Guarda imágenes, texto y capturas desde el navegador](/extension/save-from-browser)
- [Recupera un destino ausente en la extensión](/extension/extension-destination-missing)
- [Sube archivos y carpetas](/uploading/files-and-folders)
