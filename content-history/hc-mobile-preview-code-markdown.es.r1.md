---
{
  "articleId": "hc-mobile-preview-code-markdown",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza código o Markdown en el móvil",
  "summary": "Previsualiza código o Markdown de hasta 200 KiB en el móvil. Ajusta las líneas, copia o comparte el contenido y conoce qué elementos de Markdown son compatibles.",
  "category": "files",
  "articleSlug": "mobile-preview-code-markdown",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/TextStage.tsx, apps/mobile/src/viewer/codeHighlight.ts, apps/mobile/src/viewer/stages/MarkdownStage.tsx, apps/mobile/src/viewer/markdown.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "vista previa de código y Markdown en el móvil",
    "Vistas previas de documentos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e77c60349ea6d1e54d37bef4cf15b51394ca4bcadc4b2c7dd463e5271130ff3"
}
---
dosya solo previsualiza archivos de texto de forma integrada si el tamaño declarado no supera 200 × 1024 bytes. Los mayores muestran el estado de tamaño excesivo y ofrecen **Guardar en el móvil** si se permite descargar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" alt="Archivos de código y Markdown: clasificación, límite de 200 KiB, vista con sintaxis o Markdown formateado, ajuste y desplazamiento y alternativa Guardar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Código y Markdown: abre un archivo de texto compatible, confirma la vista y el total de líneas, ajusta líneas o desplázate, revisa límites y guarda si hace falta. <a class="workflow-map-full" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El código usa una vista monoespaciada con líneas numeradas y colores de sintaxis sencillos. Markdown se muestra como documento con formato, no como código original.

## Pasos

1. Abre el archivo y confirma la extensión, el tamaño, el distintivo de bloqueo y el total de líneas.
2. Para código, revisa los colores del lenguaje y usa **Ajustar líneas largas** o desplazamiento horizontal.
3. Usa **Copiar** o **Compartir** en la barra solo tras confirmar que cargó todo el contenido.
4. En Markdown, compara títulos, énfasis, listas, citas, enlaces, separadores, código en línea y bloques de código con la intención del original.
5. Trata los elementos no compatibles como párrafos de texto: no asumas que se interpreta todo CommonMark.
6. Si supera 200 KiB o falla la vista previa, guarda si se permite y abre el archivo en un editor dedicado.

### Clasificación del código

dosya reconoce marcado, JavaScript/TypeScript, CSS, Java/Kotlin/Swift/familia C, Go/Rust, JSON, SQL, YAML/TOML/INI, shell, Python/Ruby/Lua y muchas extensiones de texto. Resalta cada línea sin conservar el estado del analizador: cadenas o comentarios de varias líneas pueden tener colores imprecisos. Ayuda a leer, no es un compilador.

### Compatibilidad de Markdown

El visor admite títulos visuales de nivel 1–3, párrafos, negrita, cursiva, código en línea, enlaces externos seguros, bloques de código, citas, listas numeradas y sin numerar y separadores horizontales. Los títulos superiores usan el estilo de nivel 3. Tablas, imágenes y estructuras anidadas no se interpretan como bloques con formato: quedan como texto legible.

Solo las URL externas seguras se abren en el navegador del sistema. Un archivo de solo lectura se lee, pero no se guarda. Los bytes restringidos quedan fuera de la caché persistente en disco.

## Resultado esperado

Un archivo compatible de hasta 200 KiB se abre como código resaltado legible o Markdown con formato y el tema de la aplicación. El contenido largo o no compatible se consulta con desplazamiento, texto sin formato o guardado externo permitido.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga en el móvil](/files/mobile-download-file)
