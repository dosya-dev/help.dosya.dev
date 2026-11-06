---
{
  "articleId": "hc-upload-test-one-file",
  "locale": "es",
  "revision": 1,
  "title": "Haz una prueba de subida con un archivo",
  "summary": "Envía una muestra con nombre único a la carpeta final, espera a Hecho y usa Ver archivo y Detalles del archivo para verificar destino, nombre y tamaño.",
  "category": "uploading",
  "articleSlug": "upload-test-one-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026; no se probó el comportamiento en producción para esta revisión. Verificado con: apps/web/src/router.tsx; apps/web/src/pages/uploads.tsx; apps/web/src/lib/upload-runner.ts; apps/api/src/lib/upload/init-gates.ts; apps/api/src/lib/upload/body-pipeline.ts; apps/web/src/components/file-detail-panel.tsx.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "probar subida de un archivo",
    "preparación y comprobación previa de subidas",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "93d09dc9f537b292895d1a27f65eb4862ae97bc45affadfb89cabcabbf4f5d8b"
}
---
Una prueba de un archivo comprueba el espacio de trabajo, la carpeta, el rol, el almacenamiento, las reglas de extensión, la transferencia y la confirmación de subida antes de una subida grande. Usa un archivo pequeño y representativo con nombre único. Una coincidencia exacta en el destino puede crear una versión nueva del elemento existente.

La ruta **Subidas** exige `access_upload`; la zona de subida, `upload_files`. Los ajustes del espacio de trabajo también pueden limitar extensión, tamaño, almacenamiento por miembro, subidas simultáneas o carpeta de destino. Los archivos de más de 50 MiB usan partes reanudables de 10 MiB: una prueba pequeña no comprueba esa vía multiparte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" alt="Prueba de un archivo en cuatro pasos: muestra sin nombres coincidentes, carpeta de destino final, seguimiento de la cola a completado y verificación de ruta y bytes descargados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa un archivo representativo en el destino final, detente ante Error y verifica la ruta guardada y los bytes descargados antes de ampliar el lote. <a class="workflow-map-full" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Crea o elige un archivo pequeño de origen con la misma extensión que el lote grande y un nombre que no exista en el destino.
2. Abre **Subidas**, confirma el espacio de trabajo activo y configura **Carpeta** en **Opciones de subida** con el destino final exacto.
3. Elige **Elegir archivos**, añade solo la muestra y confirma que **Cola de subida** muestra un archivo con el nombre y tamaño previstos.
4. Mantén la pestaña abierta mientras pasa de **En cola** al porcentaje y finalmente a **Hecho**. Investiga un **Error** antes de añadir más originales.
5. Elige **Ver archivo** en la fila completada, abre **Detalles del archivo** y compara nombre y tamaño mostrados con la muestra local.
6. Elige **Ir a la ubicación** y confirma que está en la carpeta final. Descárgalo y ábrelo si la prueba debe comprobar también la recuperación de bytes.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista Archivos de dosya con el destino visible y el botón Upload resaltado antes de probar con un archivo." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Comprueba que el nombre no exista ya en el destino antes de usar <strong>Subir</strong>. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La muestra llega a **Hecho**, se abre desde la fila completada y aparece en la carpeta elegida del espacio de trabajo con el nombre y tamaño previstos. El archivo de origen local no cambia.

**Tu rol no permite subir archivos** significa que la página es visible, pero falta `upload_files`. Pide ayuda a un propietario o administrador. Un rechazo por tamaño o extensión indica el ajuste exacto del espacio de trabajo. La prueba pequeña confirma la vía normal de un archivo, el destino y los permisos. Antes de transferir sin supervisión un lote con archivos de más de 50 MiB, prueba también una muestra grande multiparte.

## Guías relacionadas

- [Sube archivos y carpetas a dosya](/uploading/files-and-folders)
- [Interpreta los estados de la muestra en la cola](/uploading/progress-and-states)
