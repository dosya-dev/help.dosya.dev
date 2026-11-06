---
{
  "articleId": "hc-search-folder-and-type",
  "locale": "es",
  "revision": 1,
  "title": "Combina el ámbito de carpeta con un filtro de tipo de archivo",
  "summary": "Combina la carpeta de navegación, el filtro lateral de tipo y la búsqueda de Archivos. Conoce cuándo Imágenes, Vídeos y Documentos abarcan todo el espacio de trabajo.",
  "category": "files",
  "articleSlug": "search-folder-and-type",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/files-params.ts, apps/web/src/lib/files-request.ts. No se probó producción; revisión pendiente de publicación. Corrección puntual de etiqueta comprobada el 2026-10-22 con apps/web/src/pages/files.tsx y apps/web/src/components/library/library-view.tsx: las bibliotecas usan una búsqueda específica del tipo; la carpeta normal usa Buscar archivos. El paso 4 nombra el campo de la vista actual sin afirmar que todas compartan etiqueta. La fecha de revisión integral y las capturas conservan su alcance original. No se realizaron búsquedas en producción.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "buscar por carpeta y tipo",
    "detalles de búsqueda avanzada de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "802316ca2bedc13689deaad0244d740d048e51e554049f0860c6b7a619a81759"
}
---
La restricción por carpeta y tipo pertenece a **Archivos** en la web, no a los resultados de búsqueda global. Su URL indica la carpeta, el filtro, la consulta y la página como estado explícito de la vista.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" alt="Carpeta y tipo: abre la ruta prevista, ten en cuenta las bibliotecas de todo el espacio de trabajo, revisa la ruta o todas las carpetas y abre solo resultados del ámbito correcto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre la ruta prevista, ten en cuenta las bibliotecas de todo el espacio de trabajo, revisa la ruta o todas las carpetas y abre solo resultados del ámbito correcto. <a class="workflow-map-full" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Un filtro normal del servidor se mantiene al navegar por carpetas. **Imágenes**, **Vídeos** y **Documentos** son bibliotecas que abarcan todas las carpetas. La cabecera indica **todas las carpetas**; la carpeta anterior solo se conserva para volver a ella al salir de la biblioteca.

## Pasos

1. Abre **Archivos** y navega hasta la carpeta en la que quieres buscar.
2. Elige el tipo en la barra lateral y lee la cabecera antes de asumir que la carpeta aún limita los resultados.
3. En **Imágenes**, **Vídeos** o **Documentos**, acepta el ámbito explícito **todas las carpetas** o vuelve a **Todos** para ver una lista limitada a una carpeta.
4. Escribe parte del nombre en la búsqueda de la vista actual y espera los 300 ms de actualización de la URL.
5. Revisa la ruta o la etiqueta **todas las carpetas** junto con la opción lateral activa.
6. Abre el resultado solo si el ámbito visible y el tipo de archivo corresponden a la tarea.

Entrar o salir de **Eliminado** borra la carpeta activa: las carpetas de la papelera tienen otro significado. Abrir un grupo borra la carpeta y el filtro porque es un conjunto plano. Cambiar la consulta o navegar reinicia las páginas.

## Resultado esperado

La lista refleja el ámbito visible en Archivos. Una lista normal permanece en su ruta; una biblioteca de tipo indica correctamente que busca en todas las carpetas.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Filtra la búsqueda por tipo de archivo](/files/search-file-type)
