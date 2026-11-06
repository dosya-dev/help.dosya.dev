---
{
  "articleId": "hc-search-file-type",
  "locale": "es",
  "revision": 1,
  "title": "Filtra los resultados de búsqueda por tipo de archivo",
  "summary": "Busca extensiones de archivo compatibles en las carpetas accesibles de dosya con Fotos, Vídeos o Documentos. Carga y comprueba todas las coincidencias en la web.",
  "category": "files",
  "articleSlug": "search-file-type",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local el 2026-10-14: apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/library-request.ts, apps/web/src/components/library/library-view.tsx y apps/api/src/lib/library/kinds.ts; no se solicitaron resultados de bibliotecas de producción.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "buscar tipo de archivo",
    "búsqueda, orden y vistas",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "52f1ce126def21d0e185f6d85a9293b2e5e6427503e472a2a317187259d6f994"
}
---
**Imágenes**, **Vídeos** y **Documentos** de la barra lateral abren bibliotecas web de todas las carpetas accesibles del espacio de trabajo. No se limitan a la carpeta de navegación, no examinan contenidos de archivos ni deducen el tipo a partir de MIME.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-file-type-workflow-map-2026-10-14.webp" alt="Bibliotecas por tipo de archivo: Imágenes, Vídeos y Documentos, búsqueda por nombre, orden por fecha y carga de 60 elementos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige una biblioteca por extensión, busca nombres de ese tipo y sigue cargando hasta que el total confirme todas las coincidencias accesibles. <a class="workflow-map-full" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Extensiones compatibles

- **Imágenes** incluye .png, .jpg, .jpeg, .gif, .svg, .webp, .bmp, .heic, .heif, .avif, .tif y .tiff.
- **Vídeos** incluye .mp4, .mov, .avi, .mkv, .webm, .m4v, .3gp, .mpg, .mpeg y .wmv.
- **Documentos** incluye .pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx, .csv, .txt, .md, .rtf, .odt, .ods, .odp y .epub.

Los archivos con extensiones fuera de estas listas no entran en ninguna de las tres bibliotecas.

## Pasos

1. En **Archivos** en la web, elige **Imágenes**, **Vídeos** o **Documentos**. Tu rol debe permitir acceder a Archivos; los miembros con acceso limitado a una carpeta solo reciben resultados de su rama de carpetas asignada.
2. Usa el campo correspondiente: **Buscar fotos…**, **Buscar vídeos…** o **Buscar documentos…**. Tras 300 milisegundos, busca fragmentos del nombre sin distinguir mayúsculas; % y _ son literales.
3. Elige el orden por fecha. Fotos ofrece **Captura · más recientes**, **Captura · más antiguos** y **Fecha de subida · más reciente**. Vídeos y documentos usan **Fecha de creación** en las dos primeras etiquetas.
4. Revisa los grupos mensuales y el total. La primera solicitud carga hasta 60 elementos.
5. Si hay más coincidencias, pulsa **Cargar N más**: añade hasta 60 elementos. Al acabar aparece **Eso es todo: N fotos.**, **Eso es todo: N vídeos.** o **Eso es todo: N documentos.**

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Lista de resultados para comprobar nombres y recuentos tras abrir la biblioteca de Fotos, Vídeos o Documentos basada en extensiones." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Comprueba los nombres y el recuento cargado frente al total antes de abrir elementos de la biblioteca de tipo elegida. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada fila tiene una extensión del tipo elegido y está dentro del ámbito accesible del miembro. Se excluyen los archivos eliminados. Sin permiso para ocultar archivos, no se reciben elementos ocultos ni descendientes de carpetas ocultas; quien puede gestionarlos sí puede verlos. El bloqueo propio de un archivo puede dejarlo visible como restringido. Los descendientes de carpetas con bloqueo completo quedan fuera hasta que el miembro tenga un token de desbloqueo de carpeta vigente. Solo se buscan nombres: coincidir con texto del documento no lo hace aparecer.

**Todos** sale de la biblioteca y vuelve a la carpeta indicada en la URL. El tipo y la consulta son de solo lectura: no convierten, mueven ni cambian las etiquetas de los archivos.

## Solución de problemas

- **La biblioteca no encuentra coincidencias.** Acorta el fragmento del nombre o vacía el campo.
- **Falta un formato conocido.** Compara la extensión final con las listas; las no compatibles se excluyen deliberadamente.
- **Solo aparece parte del total.** Sigue con **Cargar N más** hasta ver el mensaje final de recuento.
- **Aparece No se pudieron cargar tus fotos, No se pudieron cargar tus vídeos o No se pudieron cargar tus documentos.** Lee el error y pulsa **Reintentar**.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Organiza archivos](/files/organize-files)
