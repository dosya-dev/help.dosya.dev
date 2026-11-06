---
{
  "articleId": "hc-archive-download-one-entry",
  "locale": "es",
  "revision": 1,
  "title": "Verifica una entrada descargada de un archivo comprimido",
  "summary": "Descarga una entrada apta de un archivo comprimido por su fila indexada. Comprueba rechazos de acceso o compresión y verifica la copia local sin cambiar el comprimido.",
  "category": "files",
  "articleSlug": "archive-download-one-entry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/container/refusals.ts y apps/web/src/lib/archive-tree.ts. No se repitieron pruebas de descarga en producción.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "descargar una entrada de archivo comprimido",
    "Detalles de examen y extracción de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "154896b648de79d140a55e14b0dae7a66cb6ac5363cf9466dcffa575771c1fe8"
}
---
Descargar una entrada crea su copia local; no extrae todos los elementos ni modifica el ZIP, ISO o IMG almacenado en dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" alt="Descarga una entrada: abre Contenido del archivo comprimido, elige la fila indexada, usa Descargar y verifica los bytes guardados, teniendo en cuenta la normalización local del nombre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Descarga una entrada: abre Contenido del archivo comprimido, elige la fila indexada, usa Descargar y verifica los bytes guardados, teniendo en cuenta la normalización local del nombre. <a class="workflow-map-full" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Debes poder ver el archivo comprimido a través de su ruta de carpetas. Un archivo `view_only` o una carpeta superior bloqueada u oculta puede impedir la solicitud.
- Son aptas las entradas ZIP Store (método 0) o Deflate (método 8). Este visor no descarga entradas con contraseña ni métodos de compresión no compatibles.
- Distingue nombres finales repetidos en carpetas distintas por la ruta de la entrada y su tamaño sin comprimir.

## Pasos

1. Abre el archivo comprimido en **Archivos** y espera a **Contenido del archivo comprimido**.
2. Despliega las carpetas pertinentes o escribe parte del nombre en **Filtrar entradas**. Elige la fila exacta de archivo, no una carpeta.
3. Comprueba la ruta, el nombre visible normalizado y el tamaño. Una fila bloqueada explica **Esta entrada está protegida por contraseña** o **El archivo comprimido usa un método que este visor no admite (N).**
4. Elige **Descargar** en la vista de la entrada. Si no hay vista previa integrada para ese formato, usa **Descargar este archivo** en la tarjeta alternativa.
5. Deja que el navegador guarde la respuesta. La cabecera usa el último segmento de ruta original como nombre UTF-8: el navegador o el sistema operativo puede normalizarlo de forma distinta al nombre de dosya. Compara el tamaño en bytes y el contenido con la entrada elegida.


### Si se rechaza la descarga

**That entry is a folder, not a file.** indica que la fila numérica ahora corresponde a un directorio. Vuelve a abrir el archivo comprimido y elige un archivo. Un 409 identifica una entrada cifrada; un 415 indica compresión no compatible. Un rechazo 413 significa que el directorio superó su límite de procesamiento. Descarga todo el comprimido y examínalo localmente.

Las solicitudes del archivo comprimido identifican entradas por índice numérico del directorio, no por una ruta de la URL. Los nombres mostrados pierden caracteres de control, controles bidireccionales y segmentos `.` o `..`. El índice impide que una ruta manipulada elija otra entrada del servidor. Las reglas de nombres del navegador y del sistema controlan el destino local: elige una carpeta aislada y sigue tratando los bytes como no fiables.

## Resultado esperado

El navegador guarda la entrada con el nombre de respuesta derivado del último segmento de ruta original; la normalización local puede cambiar el nombre en disco. No se añade ninguna carpeta ni archivo a dosya y el archivo comprimido y su versión no cambian. Borra la copia local desde el sistema operativo si ya no la necesitas.

## Guías relacionadas

- [Examina un archivo comprimido antes de extraer](/files/archive-preview)
- [Guarda una entrada en dosya](/files/archive-save-entry)
