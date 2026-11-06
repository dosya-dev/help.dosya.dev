---
{
  "articleId": "hc-upload-prepare-file-names",
  "locale": "es",
  "revision": 1,
  "title": "Prepara los nombres de los archivos antes de subirlos",
  "summary": "Prepara los nombres antes de subir un lote grande: normalización de nombres en dosya, límite de 255 caracteres, extensiones y versiones con el mismo nombre.",
  "category": "uploading",
  "articleSlug": "upload-prepare-file-names",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-15; no se probó el comportamiento en producción para esta revisión. Verificado con: apps/web/src/lib/upload-limits.ts; apps/web/src/lib/validation-policy.generated.ts; apps/web/src/lib/dropped-entries.ts; apps/api/src/pages/api/upload/init.ts; apps/api/src/lib/workspace-do/durable-object.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "preparar nombres de archivos para subir",
    "preparación y comprobaciones antes de subir",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "4d4cdaab75b1c862bf45c7ed9e22c8636e4f0f6383d02b10fca6cbdabac42411"
}
---
La subida web ajusta los nombres antes de validarlos. Elimina los espacios al principio y al final, sustituye `/` y `\\` por `_`, elimina los caracteres de control ASCII y convierte los nombres completos `.` o `..` en `_`. El resultado debe tener como máximo 255 caracteres.

Las reglas de subida del espacio de trabajo permiten o bloquean extensiones. dosya obtiene la extensión del último sufijo, en minúsculas. Un archivo con el mismo nombre en el mismo destino suele convertirse en una versión nueva del existente. Cambia primero el nombre de uno de los originales si ambos deben seguir siendo elementos independientes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" alt="Comprobación de nombres en cuatro pasos: archivos coincidentes, límite de 255 caracteres, reglas de extensiones del espacio de trabajo y nombre guardado de una muestra." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba las coincidencias de nombres, la longitud y las extensiones antes del lote. Después, sube una muestra y confirma su nombre guardado con <strong>Ver archivo</strong>. <a class="workflow-map-full" href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-prepare-file-names-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la carpeta de destino en dosya y compara los nombres de origen con los archivos existentes. Elige otros nombres si no quieres crear una versión nueva.
2. Mantén cada nombre en 255 caracteres como máximo tras quitar los espacios de los extremos, incluida la extensión. Los nombres más largos se rechazan con **El nombre supera 255 caracteres.**
3. Sustituye los separadores de rutas y los caracteres de control ASCII si necesitas conservar el nombre exacto, ya que, de lo contrario, se ajustarán automáticamente al recibirlos.
4. Conserva las comillas normales, los apóstrofos, `<` y `>` si la plataforma local lo permite. La política actual de dosya para nombres de un solo segmento admite esos caracteres.
5. Confirma que cada sufijo final cumple la lista de extensiones permitidas o bloqueadas del espacio de trabajo. Los archivos sin extensión aparecen como **(no extension)** cuando la lista de permitidos exige una.
6. Sube una muestra, espera a **Listo** y elige **Ver archivo** para revisar el nombre guardado. Cambia el nombre del original local antes del lote grande si el ajuste automático ha cambiado el nombre que querías.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista de archivos de dosya con nombres existentes y el botón de subida resaltado tras comprobar las coincidencias." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Revisa los nombres del destino antes de usar <strong>Subir</strong>, porque una coincidencia exacta crea una versión nueva. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada fila aceptada de la cola tiene un nombre reconocible y válido y una extensión permitida. Cada nombre de origen distinto crea un elemento independiente. Una coincidencia exacta intencionada actualiza el historial de versiones del existente.

Las subidas de carpetas omiten automáticamente `.DS_Store`, `Thumbs.db`, `desktop.ini` y los nombres AppleDouble que empiezan por `._`. Un sufijo bloqueado deja una fila con error: **El tipo de archivo .ext no está permitido en este espacio de trabajo.** Si no está en la lista de permitidos, el mensaje indica **is not in the allowed list**. Corrige el nombre local, quita la fila rechazada y añade el original renombrado como una subida nueva, en lugar de pulsar Reintentar sin cambiarlo.

## Guías relacionadas

- [Subir archivos y carpetas a dosya](/uploading/files-and-folders)
- [Consulta los estados de rechazo y finalización de archivos renombrados](/uploading/progress-and-states)
