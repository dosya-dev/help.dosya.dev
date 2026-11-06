---
{
  "articleId": "hc-archive-entry-preview",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza un archivo dentro de un archivo comprimido",
  "summary": "Previsualiza un archivo compatible dentro de un ZIP, ISO o IMG en dosya. Conoce los límites de texto, los métodos de compresión bloqueados y el acceso de solo lectura.",
  "category": "files",
  "articleSlug": "archive-entry-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts y apps/api/src/lib/container/refusals.ts. No se repitieron pruebas en producción.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "vista previa de entrada de archivo comprimido",
    "herramientas de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "eff85f1fbda37ff5f20107db5aaa0a66d3f695389bd23c147fa59497b5b5bd4e"
}
---
El visor de archivos comprimidos muestra una entrada compatible sin guardarla antes como archivo aparte en dosya. Sirve para confirmar el contenido, pero no concede permiso de descarga ni modifica el contenedor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" alt="Vista previa de una entrada de archivo comprimido: fila elegida por índice y contenido mostrado en el visor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Identifica la entrada elegida por el nombre y el tamaño de la fila y compáralos con el pie de la vista previa. <a class="workflow-map-full" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué se puede previsualizar

Las vistas web y de escritorio muestran imágenes, PDF, vídeo, audio y texto legible. Para una entrada de archivo comprimido, el texto se detecta solo por nombre: extensiones comunes de código, configuración, marcado, subtítulos y texto, y nombres sin extensión reconocidos como `README` y `Dockerfile`. El visor no aporta un tipo MIME a esa comprobación.

No se obtienen entradas de texto de más de 2 MiB para mostrarlas integradas. La tarjeta indica **Demasiado grande para previsualizarlo aquí (size).** y ofrece **Descargar este archivo**. Para una entrada apta, dosya obtiene todo el texto pero muestra hasta 200.000 caracteres. Si lo recorta, indica **Se muestran los primeros 200.000 caracteres. Descarga el archivo para ver el resto.**

## Pasos

1. Abre el ZIP, ISO o IMG en el navegador o en el escritorio.
2. Recorre **Contenido del archivo comprimido** o escribe en **Filtrar entradas** para filtrar por nombre.
3. Elige una fila de archivo con tamaño. Las de directorio se abren o cierran y no se seleccionan como vista previa.
4. Confirma que la barra de selección nombra la entrada prevista. El pie de las vistas de imagen, contenido multimedia y texto incluye el nombre normalizado y el tamaño sin comprimir.
5. Usa los controles nativos de PDF, vídeo o audio según necesites. Los tipos no compatibles muestran una tarjeta de descarga, sin contenido engañoso.
6. Cierra el visor cuando termines. Este flujo no requiere extracción.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Ejemplo de imagen compatible: contenido que debe aparecer al elegir una entrada de imagen del archivo comprimido." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Una imagen compatible se abre directamente en la vista previa. Si hay nombres finales repetidos, la identidad de su fila del archivo comprimido sigue siendo la comprobación decisiva. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Acceso y fallos

Las vistas previas usan los permisos de visualización. Un archivo comprimido o carpeta superior de solo lectura puede permitir ver el contenido aunque los controles más estrictos de **Descargar** y **Guardar en dosya** lo rechacen después. El contenido totalmente bloqueado u oculto y las carpetas fuera de la referencia permitida al miembro siguen sin estar disponibles.

Solo se abren entradas STORE y DEFLATE. La protección por contraseña produce **This entry is password-protected**. Otros algoritmos devuelven errores como **This entry uses Deflate64 compression, which is not supported.** Si la longitud de los datos difiere del tamaño declarado, dosya trata el contenedor como mal formado en vez de transmitir bytes sin comprobar.

**No se pudo abrir esta entrada.** indica un fallo de obtención o decodificación del texto. Vuelve a elegir la fila una vez, confirma la versión del archivo comprimido y prueba a descargarlo completo y usar una herramienta local de confianza si persiste. Las respuestas de entradas admiten caché privada de 3.600 segundos; las URL por versión evitan confundir entradas de versiones distintas.

## Resultado esperado

La vista previa muestra la entrada exacta o un estado de solo descarga o rechazo que explica por qué no se puede mostrar integrada. El archivo comprimido almacenado no recibe una versión nueva ni se crea un elemento extraído en la nube.

## Guías relacionadas

- [Examina archivos comprimidos](/files/archive-preview)
- [Previsualiza archivos](/files/preview-files)
