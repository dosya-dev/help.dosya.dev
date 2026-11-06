---
{
  "articleId": "hc-preview-files",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza archivos sin descargarlos",
  "summary": "Abre imágenes, PDF, multimedia, documentos, texto, libros y archivos comprimidos compatibles en el navegador. Usa la alternativa si el formato no tiene vista previa.",
  "category": "files",
  "articleSlug": "preview-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificados el visor inglés actual de Archivos y el código web/API el 2026-10-14. Las capturas usan un espacio de trabajo local aislado de propietario con datos controlados de la API actual y archivos ficticios. Se confirmaron visor de imágenes, panel de detalles y versiones, navegación anterior/siguiente, mensaje de formato no compatible, Abrir como texto y Descargar, fallo de códec de vídeo, límite de texto, límite de conversión Office, lector PDF y visor de archivos comprimidos. No se probaron los servicios de conversión de producción, todos los códecs ni todos los casos de archivos comprimidos. Se añadió un mapa de interfaz específico con los controles verificados.",
  "related": [
    "hc-search-files",
    "hc-download-files",
    "hc-version-history",
    "hc-contact-support"
  ],
  "keywords": [
    "previsualizar archivo",
    "visor de archivos",
    "vista previa PDF",
    "vista previa de imagen",
    "vista previa de vídeo",
    "vista previa de audio",
    "vista previa de archivo comprimido",
    "archivo no compatible",
    "abrir como texto"
  ],
  "sourceRevision": 2,
  "sourceHash": "a21f991a75807b9d3225f3667593f48a52164195530ee781f4c4cdc7768f3032"
}
---
Abre **Archivos** en el espacio de trabajo previsto y pulsa el nombre o elige **Ver** en su menú. dosya lo abre en una capa superpuesta si hay visor web. El archivo permanece en el espacio; la vista previa no crea una descarga ni modifica el archivo guardado.

<figure class="help-screenshot"><a href="/screenshots/file-preview-controls-map-2026-10-14.webp"><img src="/screenshots/file-preview-controls-map-2026-10-14.webp" alt="Cuatro pasos: visor de archivo, panel de detalles, navegación y alternativa de descarga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de interfaz: abre el visor, usa los controles del formato, comprueba los detalles y descarga solo si hace falta. <a href="/screenshots/file-preview-controls-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma el espacio de trabajo activo y usa un archivo de prueba inocuo.
- Tu rol debe permitir acceder al archivo y carpeta. Un bloqueo completo puede exigir contraseña antes de abrir el visor.
- Espera a que se prepare la primera vista. PDF y Office pueden cargar código o convertir el documento antes de mostrarlo.
- Usa **Descargar** como alternativa para formatos o códecs que el navegador no pueda mostrar.
- La vista previa sirve para leer; no demuestra que reproduzca todas las funciones de la aplicación original.

## Pasos: abre y recorre una vista previa

1. Abre **Archivos** y localiza el archivo.
2. Pulsa su nombre o elige **Ver** en el menú.
3. Revisa el contenido central y usa **Detalles** a la derecha para ver tamaño, tipo, región, persona que lo subió, fechas, origen y recuentos de enlaces y comentarios.
4. Usa las flechas izquierda y derecha para recorrer la lista actual. La tira inferior sigue el mismo orden.
5. En imágenes, usa el zoom de cabecera; en audio y vídeo, sus controles. PDF, archivos comprimidos, libros, CSV, Markdown y texto tienen controles propios.
6. Descarga cuando necesites los bytes originales en una aplicación local.
7. Pulsa **×** o Escape para cerrar.

<figure class="help-screenshot">
  <a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visor web de dosya con la imagen ficticia Campaign overview, zoom, navegación de archivos y panel Detalles." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La imagen compatible se abre en el centro. Alrededor están la navegación, el zoom, la descarga y los detalles del archivo. Nombres e ilustraciones son datos ficticios locales. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Qué admite el visor actual

| Familia | Comportamiento del navegador |
| --- | --- |
| Imágenes | PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO y HEIC/HEIF tienen vista previa; HEIC/HEIF puede decodificarse en el navegador como alternativa. |
| PDF | Lector PDF de dosya con páginas, miniaturas y búsqueda. |
| Vídeo y audio | Reproductor integrado si el navegador admite el códec. Una extensión conocida no garantiza decodificar su contenido en todos los navegadores. |
| Office | DOCX, XLSX, PPTX y otros formatos Office/OpenDocument listados pueden preparar un PDF integrado y ofrecer **Abrir en el editor**. |
| Texto y código | Texto compatible, con resaltado de sintaxis en archivos pequeños. Markdown, CSV y TSV tienen vistas estructuradas. |
| Libros y contactos | EPUB, MOBI, AZW3, FB2, CBZ y vCard tienen lectores propios. |
| Archivos comprimidos e imágenes de disco | ZIP, ISO e IMG compatibles abren un explorador de entradas. Otros formatos pueden ofrecer descarga. |

Compatibilidad significa que el visor actual tiene una vía para el formato. La vista real puede depender de datos de archivo válidos, compatibilidad multimedia del navegador, conversión disponible, tamaño y permisos.

## Pasos: usa la alternativa para archivos sin vista previa

1. Abre el archivo en el visor.
2. Lee el mensaje central. Si el tipo es desconocido, indica que no hay vista previa.
3. Usa **Abrir como texto** solo si es razonable que contenga texto. Los datos binarios pueden verse ilegibles; abrirlos así no modifica el archivo.
4. Pulsa **Descargar** para abrir el original en una aplicación compatible.
5. Si un archivo normalmente compatible falla, compara la extensión y el tipo real y prueba otro navegador actual antes de informar del problema.

<figure class="help-screenshot">
  <a href="/screenshots/preview-unsupported-file-2026-10-12.webp"><img src="/screenshots/preview-unsupported-file-2026-10-12.webp" alt="Visor de dosya con No hay vista previa para este tipo de archivo en un PSD ficticio y acciones Abrir como texto y Descargar." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Un formato no compatible conserva los detalles del archivo y ofrece texto o descarga expresamente, en vez de un visor vacío. <a href="/screenshots/preview-unsupported-file-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El archivo compatible aparece en el visor web sin descarga aparte. El visor identifica el archivo, ofrece controles de lectura o reproducción adecuados y permite recorrer la lista actual.

Sin vista previa integrada, dosya ofrece **Descargar** y, en formatos desconocidos, la opción **Abrir como texto**.

## Límites de vista previa y permisos

- Texto, Markdown, CSV y TSV tienen un límite de 2 MB. Los mayores ofrecen descarga. El resaltado de sintaxis se limita a contenidos menores aunque aún pueda verse texto sin formato.
- Si el resultado de conversión de Office supera 20 MB, no se carga el PDF integrado y aparece la alternativa. También puede ocurrir si el servicio documental no puede prepararlo.
- Audio y vídeo dependen de los códecs del navegador. MP4, MOV, MKV y extensiones de audio indican contenedor o familia, no garantizan decodificar sus pistas.
- El explorador de archivos comprimidos admite ZIP, ISO e imágenes de disco compatibles. Los libros basados en ZIP usan su lector. Esta guía no afirma que se puedan recorrer RAR, 7z, TAR o GZ.
- Se respetan visibilidad, confinamiento a carpetas y bloqueos; no se elude el acceso.
- Previsualizar no convierte el formato. Descargar o renombrar tampoco cambia el formato subyacente.

## Solución de problemas

**El visor indica que no hay vista previa.** Usa **Descargar** y abre el archivo en su aplicación original. Si puede tener texto, **Abrir como texto** es un intento de solo lectura que puede mostrar datos binarios ilegibles.

**El texto es demasiado grande.** El visor web de texto llega hasta 2 MB. Descarga el archivo y usa un editor para archivos mayores.

**El vídeo abre, pero no reproduce.** El navegador no pudo decodificar su códec. Descarga el archivo y usa un reproductor con más códecs, como VLC.

**Office queda en Preparando vista previa… y ofrece la alternativa.** Espera un poco y reintenta una vez. Si persiste, usa **Abrir en el editor** o **Descargar**. Al contactar con soporte, indica el tipo de archivo, el tamaño aproximado, la hora y el error sin datos sensibles.

**La vista es incompleta o difiere de la aplicación original.** Usa la aplicación original para aprobar diseños con precisión, editar, usar macros, objetos incrustados y otras funciones propias.

**Pide una contraseña de bloqueo.** Introduce la del archivo o carpeta recibida por el procedimiento del espacio de trabajo. No la envíes en una solicitud de soporte.

## Preguntas frecuentes

### ¿Previsualizar guarda el archivo en la carpeta Descargas?

No. El navegador obtiene los datos para mostrar la vista, pero no crea una descarga local normal salvo que elijas **Descargar**.

### ¿Puedo previsualizar PDF, vídeos y ZIP?

Sí. PDF usa el lector de dosya; el vídeo compatible se reproduce integrado y ZIP usa el explorador de archivos comprimidos. Códecs y contenidos aún pueden obligar a usar la alternativa.

### ¿Puedo editar desde la vista previa?

El visor sirve principalmente para leer. Algunas imágenes, vídeos, texto y Office compatibles ofrecen edición, un flujo aparte que guarda una versión nueva.

## Guías relacionadas

- [Busca archivos en el espacio de trabajo correcto](/files/search-files)
- [Descarga uno o varios archivos](/uploading/download-files)
- [Restaura una versión anterior](/files/version-history)
- [Contacta con soporte con información útil](/troubleshooting/contact-support)
