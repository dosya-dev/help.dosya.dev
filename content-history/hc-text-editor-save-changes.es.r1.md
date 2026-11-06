---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "es",
  "revision": 1,
  "title": "Guarda cambios en un archivo de texto",
  "summary": "Guarda cambios de texto del navegador como versión nueva. Distingue Guardar en página completa de Guardar versión en el superpuesto y verifica el contenido tras guardar o recibir una respuesta incierta.",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts y apps/api/src/pages/api/upload/init.ts el 14/10/2026. No se consultó producción; esta revisión está pendiente de publicación. Comprobación concreta del código el 23/10/2026 con apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts y el inicio de subidas: distingue el editor de texto sin formato y Markdown de página completa del superpuesto al visor, incluida la carga del contenido actual, controles de guardado, borradores y comprobaciones de conflicto en el cliente. Se conserva la fecha de revisión completa original; no se consultó producción.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "guardar cambios del editor de texto",
    "Edición de texto en el navegador",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "59f64828fe9145213f78fa51e75e37abf9d6af963694b5c1aa40a6bbaca36e18"
}
---
Los editores de texto suben el documento completo editado como versión nueva del mismo archivo. El texto sin formato y Markdown de Archivos usan **Guardar** en el editor de página completa, que queda abierto tras guardar con éxito. Otros textos reconocidos usan **Guardar versión** en el superpuesto, que se cierra tras guardar con éxito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: revisar la edición, elegir Guardar versión, esperar a que termine Guardando y reabrir la versión más reciente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa muestra Guardar versión en el editor superpuesto. El de texto sin formato y Markdown de página completa usa Guardar y sigue abierto tras guardar. <a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Acceso necesario.** Necesitas pertenencia al espacio de trabajo, acceso a Archivos, `upload_files`, un destino de escritura y almacenamiento suficiente del plan y espacio de trabajo. Rigen las reglas de subida: extensiones, tamaño por archivo, asignación del miembro, simultaneidad, visibilidad y copias de seguridad bloqueadas.

## Pasos

1. Abre un archivo compatible con **Editar** y haz el mínimo cambio previsto. El editor ajusta líneas largas sin que eso implique reformatearlas.
2. Relee las líneas cercanas. dosya envía todo el documento, no un parche: incluiría cualquier eliminación accidental en otra parte.
3. Elige **Guardar** en el editor de página completa o **Guardar versión** en el superpuesto. El botón se desactiva e indica **Guardando…** durante la solicitud. El de página completa puede avisarte antes de guardar de que el archivo ha cambiado. Revisa el conflicto antes de cancelar y combinar, guardar otra copia o sobrescribir deliberadamente.
4. Mantén abierta la pestaña hasta que termine. Los borradores locales de página completa ayudan a recuperar el texto si hay almacenamiento del navegador; no son un guardado completo en la nube. El superpuesto solo conserva texto sin guardar en memoria.
5. El guardado correcto en página completa indica **Guardado como nueva versión** y mantiene el editor abierto con el estado actualizado. En el superpuesto indica **Guardado — Archivo guardado como versión nueva.**, lo cierra y actualiza el visor.
6. Comprueba el texto y la fila más reciente de Versiones. El editor de página completa puede abrir **Historial de versiones**; el superpuesto vuelve al visor. Si falla el guardado, conserva una copia local antes de reintentar. Verifica el contenido actual tras una respuesta de red incierta.

**Mensajes de fallo.** El editor de página completa indica **No se pudo guardar este archivo.** con detalles; el superpuesto indica **No se pudo guardar**. El inicio o la transferencia de bytes puede incluir un mensaje del servidor, `Could not start upload` o `Failed to save`. Conserva el borrador y resuelve la causa. Si el servidor guardó pero se perdió la respuesta, un fallo indicado no demuestra que no exista una versión nueva.

## Resultado esperado

El guardado confirmado conserva el ID y el nombre del archivo y establece el texto editado como actual. Las versiones anteriores dependen de los plazos de conservación y límites. **Guardar como copia** en un conflicto crea otro archivo con nombre distinto. Ante un fallo, comprueba el contenido actual antes de asumir que no se escribió nada.

## Guías relacionadas

- [Qué archivos de texto puedes editar](/files/edit-text)
- [Abre y examina el historial de versiones](/files/version-history)
