---
{
  "articleId": "hc-text-editor-open-file",
  "locale": "es",
  "revision": 1,
  "title": "Abre un archivo de texto en el editor de dosya",
  "summary": "Abre archivos de texto compatibles de hasta 2 MiB. Distingue el editor de texto sin formato y Markdown de página completa del superpuesto al visor y reconoce fallos de carga.",
  "category": "files",
  "articleSlug": "text-editor-open-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts y apps/api/src/pages/api/upload/init.ts el 14/10/2026. No se consultó producción; esta revisión está pendiente de publicación. Comprobación concreta del código el 23/10/2026 con apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts y el inicio de subidas: distingue el editor de texto sin formato y Markdown de página completa del superpuesto al visor, incluida la carga del contenido actual, controles de guardado, borradores y comprobaciones de conflicto en el cliente. Se conserva la fecha de revisión completa original; no se consultó producción.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "abrir archivo en el editor de texto",
    "Edición de texto en el navegador",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "11424f9226d1cb779256aedbc6790a545b4384bcb69a631fe65441d0aacc311b"
}
---
La vista previa y la edición de texto usan el mismo detector de tipos legibles, pero **Editar** añade dos condiciones: el archivo no puede superar 2 MiB ni tener un bloqueo completo propio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: elegir la versión de texto, confirmar que se puede editar, elegir Editar y comprobar que CodeMirror carga esos bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa muestra el editor superpuesto: la versión elegida en la vista previa de solo lectura aporta el contenido inicial. El texto sin formato y Markdown ahora abren otro editor de página completa con el contenido actual. <a class="workflow-map-full" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Texto reconocido.** dosya admite extensiones habituales de texto, Markdown, JSON, YAML, CSV/TSV, XML, HTML/CSS, JavaScript/TypeScript, Python, SQL, shell, configuración, subtítulos y código. También tipos MIME de texto y nombres sin extensión como `README`, `LICENSE`, `Dockerfile`, `Makefile` y `.env`.

## Pasos

1. En **Archivos**, elige el nombre del archivo para abrir el visor. `.txt`, `.md` y `.markdown` usan el editor de página completa, que carga el contenido actual aunque la vista previa sea de otra versión. Otros textos reconocidos usan el superpuesto: elige **Última versión** o una versión anterior si quieres partir de sus bytes.
2. Comprueba que el visor muestre texto y no una tarjeta de archivo no compatible. La vista previa rechaza contenido de más de 2 MiB e indica que es demasiado grande.
3. Busca **Editar** en la cabecera. No aparece para archivos de más de 2 MiB ni si su propio modo de bloqueo es `full_lock`.
4. Elige **Editar**. El editor de página completa obtiene los detalles actuales y revalida el contenido original actual. El superpuesto obtiene los bytes de la versión elegida, incluso histórica. Ambos inician CodeMirror con ajuste de líneas.
5. Confirma el nombre. El de página completa tiene **Guardar**; Markdown ofrece además vistas **Dividida**, **Editar** y **Vista previa**, con Editar y Vista previa en pantallas estrechas. El superpuesto tiene **Guardar versión** y carga modos para lenguajes reconocidos.
6. Si falla la carga, el editor de página completa mantiene una pantalla de error con **Reintentar**. El superpuesto se cierra e indica **Editor no disponible — No se pudo abrir el editor de texto.** Revisa el acceso y la conexión antes de reintentar.

**Codificación.** La vista previa reconoce marcas de orden de bytes UTF-16 little-endian y big-endian. El editor carga la respuesta como texto mediante el navegador: conserva una copia local aparte antes de editar un archivo sensible a la codificación.

## Resultado esperado

El editor de página completa abre el contenido actual de texto sin formato o Markdown con **Guardar**. El superpuesto abre la versión elegida con **Guardar versión**. Un fallo de carga no crea versión y se indica en la interfaz de error del editor correspondiente.

## Guías relacionadas

- [Edita texto en dosya](/files/edit-text)
- [Examina el historial de versiones del archivo](/files/version-history)
