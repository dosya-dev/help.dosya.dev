---
{
  "articleId": "hc-folder-download-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona la descarga de un archivo comprimido de carpeta",
  "summary": "Usa la pestaña del archivo comprimido y el rechazo exacto para distinguir carpetas vacías, bloqueos, exceso de tamaño, permisos y otros fallos del navegador.",
  "category": "uploading",
  "articleSlug": "folder-download-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026; no se probó en producción esta revisión. Verificado con: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-entries.ts. Comprobación puntual el 23/10/2026 con apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts y apps/api/src/lib/workspace-do/repo/gates.ts: ZIP respeta los accesos personales a carpetas antecesoras, pero siempre excluye archivos con modo propio view_only/full_lock; desbloquear la vista previa no altera el modo guardado. Se conserva la fecha de revisión completa; no hubo descarga en producción.",
  "related": [
    "hc-download-files",
    "hc-slow-transfer"
  ],
  "keywords": [
    "solucionar descarga de carpeta",
    "archivos comprimidos descargados en navegador",
    "ayuda de dosya",
    "transferencia de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "d05af71353724acdd648725f263f7e2af94c348bb3b8cfc93e1c3f59b31ce9e1"
}
---
Descarga una carpeta con **Descargar** en su fila o **Descargar ZIP** en una selección. `dosya-download.zip` se transmite directamente al navegador. El servidor no crea una tarea de archivo comprimido en segundo plano: usa la nueva pestaña, la lista de descargas y el rechazo exacto de la API para diagnosticar.

Una carpeta sigue siendo una sola solicitud de archivo comprimido, sin importar cuántos descendientes tenga. El servidor aplica después los máximos de 10.000 entradas y 5 GiB a los archivos incluidos. Omite los ocultos y los bloqueados por el archivo o sus carpetas antecesoras. Si todo está bloqueado, puede responder de forma neutra **No items found**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" alt="Diagnóstico de archivo comprimido de carpeta en cuatro pasos: permiso de descarga, contenido vacío u oculto, máximo de 10.000 archivos y máximo de 5 GiB de datos de origen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Relaciona el rechazo exacto con permisos, visibilidad, 10.000 archivos o 5 GiB totales de origen antes de elegir una carpeta menor. <a class="workflow-map-full" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos**, busca la carpeta y comprueba que tu rol muestra **Descargar**. Si falta, revisa el permiso de descarga, no el tamaño del archivo comprimido.
2. Inicia la descarga una vez y deja visible la nueva pestaña. Anota toda la respuesta, sin pulsar repetidamente mientras puede estar empezando la transmisión.
3. Ante **This folder is empty - there's nothing to download**, añade un archivo o elige una carpeta con contenido. Ante **No items found**, revisa la visibilidad y desbloquea las carpetas antecesoras con contraseña que procedan. El modo propio **Contraseña** o **Solo lectura** de un archivo lo excluye del ZIP incluso tras desbloquear su vista previa. Solo quitar expresamente el bloqueo con permisos cambia eso.
4. Ante **Too many files to archive at once (max 10000)**, divide el árbol bajo esa carpeta y descarga subcarpetas menores.
5. Ante **Archive too large (max 5 GiB)**, divide por bytes totales de origen. Borrar copias locales no reduce el tamaño en el servidor.
6. Confirma que se completa la descarga del nuevo `dosya-download.zip` y revisa rutas y nombres: un árbol parcialmente bloqueado puede omitir archivos que no puedes descargar.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barra de selección de Archivos con Download ZIP sobre las filas elegidas, incluidas una carpeta y archivos sueltos." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Usa la misma barra de selección para una prueba menor si la carpeta supera un límite del archivo comprimido. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una carpeta de prueba con permiso, contenido y tamaño dentro de ambos límites inicia una descarga. El archivo comprimido conserva las rutas internas incluidas y no cambia el espacio de trabajo.

**You don't have download permission** requiere que un propietario o administrador del espacio de trabajo cambie el rol. **Nothing to download - the selection contains no files** significa que las filas activas elegidas no generaron entradas en el archivo comprimido. Un fallo de red tras empezar la transmisión puede dejar un archivo local parcial sin control de reintento en dosya. Descártalo y repite la descarga desde Archivos cuando se estabilice la conexión.

## Guías relacionadas

- [Prueba a descargar una carpeta menor desde Archivos](/uploading/download-files)
- [Soluciona una subida o descarga lenta](/troubleshooting/slow-transfer)
