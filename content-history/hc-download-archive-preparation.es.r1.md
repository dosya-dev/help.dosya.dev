---
{
  "articleId": "hc-download-archive-preparation",
  "locale": "es",
  "revision": 1,
  "title": "Inicia una descarga ZIP por transmisión",
  "summary": "Inicia una descarga ZIP desde Archivos, da tiempo al navegador para aceptar la descarga y confirma que empieza sin crear solicitudes duplicadas de archivo comprimido.",
  "category": "uploading",
  "articleSlug": "download-archive-preparation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026; no se probó en producción esta revisión. Verificado con: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-stream.ts. Comprobación puntual el 23/10/2026 con apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-entries.ts y apps/api/src/lib/workspace-do/repo/gates.ts: ZIP respeta los accesos personales a carpetas antecesoras, pero excluye archivos con modo propio view_only/full_lock. Desbloquear la vista previa no altera ese modo guardado. Se conserva la fecha de revisión completa; no hubo descarga en producción.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "preparación de descarga de archivo comprimido",
    "preparar y verificar descarga",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce43a3e599b5bf191776bd4e74bc34abf07bb6f70e6b9115def432f6eb1983de"
}
---
dosya no crea una tarea de creación de archivo comprimido con una pantalla aparte que avise de cuándo está listo. **Descargar ZIP** lleva el navegador a una respuesta por transmisión y Archivos indica de inmediato **Descarga iniciada** con **El navegador está preparando tu ZIP.** Mantén la nueva pestaña o la descarga activa al empezar.

Cada solicitud incluye como máximo 10.000 archivos y 5 GiB de datos de origen. El archivo comprimido se llama `dosya-download.zip`. Necesitas acceso a Archivos y `download_files`; un rol sin permiso recibe **You don't have download permission**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" alt="Descarga de archivo comprimido en cuatro pasos: Download ZIP disponible, respuesta transmitida, dosya-download.zip en el navegador y revisión final del ZIP." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma <strong>Descargar ZIP</strong>, inicia una transmisión, comprueba <code>dosya-download.zip</code> en el navegador y revisa los nombres del primer nivel. <a class="workflow-map-full" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos** en el espacio de trabajo de los elementos de origen y confirma que tu rol muestra acciones de descarga.
2. Elige los archivos o carpetas necesarios. La barra indica el número y ofrece **Descargar ZIP**.
3. Pulsa **Descargar ZIP** una vez. Para un archivo comprimido, dosya abre el punto de conexión de transmisión en otra pestaña y muestra **Descarga iniciada**.
4. Deja abierta la pestaña o transferencia mientras el servidor recorre carpetas e inicia el ZIP. No hay una tarjeta de progreso de dosya que debas esperar.
5. Busca `dosya-download.zip` en la lista de descargas. Una página visible de error JSON indica un rechazo previo a la descarga.
6. Al acabar, abre el ZIP y compara los nombres del primer nivel con la selección antes de borrar o mover originales.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Lista Archivos con dos filas seleccionadas y Download ZIP visible en la barra de selección." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La barra de selección de Archivos muestra la acción exacta <strong>Descargar ZIP</strong> para combinar en un archivo comprimido. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El navegador inicia una descarga llamada `dosya-download.zip`. dosya registra la transferencia del archivo comprimido antes de transmitir; los archivos y carpetas originales no cambian.

Si la pestaña indica **Too many files to archive at once (max 10000)** o **Archive too large (max 5 GiB)**, reduce la carpeta o selección y crea archivos comprimidos separados. **This folder is empty - there's nothing to download** significa que no hay archivos descargables. **No items found** también puede indicar que todos están ocultos o bloqueados. Vuelve a Archivos y revisa visibilidad, bloqueos propios y carpetas antecesoras. Desbloquear una antecesora con contraseña puede ayudar. Para incluir un archivo en ZIP, un gestor autorizado debe quitar expresamente su modo propio **Contraseña** o **Solo lectura**. Desbloquear solo la vista previa no lo incluye.

## Guías relacionadas

- [Elige archivos y carpetas para descargar un archivo comprimido](/uploading/download-files)
- [Verifica un archivo comprimido ZIP de dosya descargado](/uploading/verify-downloaded-archive)
