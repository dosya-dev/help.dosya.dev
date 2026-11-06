---
{
  "articleId": "hc-text-editor-find-in-file",
  "locale": "es",
  "revision": 1,
  "title": "Busca texto dentro de un archivo de texto de dosya",
  "summary": "Busca un término en el editor CodeMirror, recorre coincidencias sin activar atajos de Archivos y mantén el documento sin cambios hasta guardar.",
  "category": "files",
  "articleSlug": "text-editor-find-in-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts y apps/api/src/pages/api/upload/init.ts el 14/10/2026. No se consultó producción; esta revisión está pendiente de publicación. Comprobación concreta del código el 23/10/2026 con apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts y el inicio de subidas: distingue el editor de texto sin formato y Markdown de página completa del superpuesto al visor, incluida la carga del contenido actual, controles de guardado, borradores y comprobaciones de conflicto en el cliente. Se conserva la fecha de revisión completa original; no se consultó producción.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "buscar dentro de un archivo en el editor",
    "Edición de texto en el navegador",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfed7c62dac15ec193de988adb6ed1b9e68ebc7043e122c565b03a845dc44c9"
}
---
Los editores web de dosya usan la búsqueda de CodeMirror. Desde Archivos, `.txt`, `.md` y `.markdown` abren el editor de página completa; otros textos reconocidos abren el superpuesto. Buscar solo cambia la selección y el área visible; no crea una versión.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: abrir un archivo de texto compatible, iniciar la búsqueda del editor, recorrer coincidencias y cerrar la búsqueda sin guardar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El flujo distingue la búsqueda dentro del editor del campo de búsqueda de la página Archivos. <a class="workflow-map-full" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de buscar.** **Editar** solo aparece si el nombre o MIME indica texto reconocido, el archivo no supera 2 MiB y no está en modo `full_lock`.

## Pasos

1. Abre el archivo de texto en Archivos y elige **Editar** en la cabecera. Espera a que aparezcan el nombre y el documento editable. El editor de página completa carga el contenido actual; el superpuesto usa la versión elegida en la vista previa.
2. Pulsa Ctrl+F en Windows/Linux o Command+F en macOS. El de página completa abre su barra incluso desde Vista previa de Markdown, mostrando de nuevo el panel de código. En el superpuesto, haz clic primero en el documento para dar el foco a CodeMirror.
3. Introduce una palabra o frase distintiva en la búsqueda de CodeMirror. Usa puntuación exacta u opciones de mayúsculas solo si el panel las ofrece y las necesitas.
4. Ve a la coincidencia siguiente o anterior con los controles o atajos mostrados. Mira la selección activa en el documento, no el contador de búsqueda de página del navegador.
5. Si no hay coincidencias, acorta el término y revisa espacios, puntuación y contenido cargado. Elegir una fila anterior de Versiones solo aporta bytes históricos al superpuesto; el de página completa carga el contenido actual.
6. Cierra la búsqueda al acabar. Cierra el editor si solo has leído texto. Guarda los cambios previstos con **Guardar** en página completa o **Guardar versión** en el superpuesto.

**Distingue las dos búsquedas.** **Buscar archivos…** busca nombres de archivos y carpetas en la lista Archivos. Ctrl/Command+F con el foco en el editor busca en el documento cargado. Puede aparecer la búsqueda de página del navegador si el foco está fuera de CodeMirror.

## Resultado esperado

El editor recorre las apariciones del término y el archivo sigue intacto. Buscar no crea una versión. Para guardar, usa **Guardar** en página completa o **Guardar versión** en el superpuesto.

## Guías relacionadas

- [Edita texto compatible en el navegador](/files/edit-text)
- [Revisa las versiones antes de cambiar el contenido](/files/version-history)
