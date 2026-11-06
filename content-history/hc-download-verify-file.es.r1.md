---
{
  "articleId": "hc-download-verify-file",
  "locale": "es",
  "revision": 1,
  "title": "Verifica nombre y tamaño de un archivo descargado",
  "summary": "Compara nombre y tamaño mostrado del archivo descargado con Detalles del archivo de dosya. Abre la copia local para confirmar que llegó el elemento previsto.",
  "category": "uploading",
  "articleSlug": "download-verify-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026; no se probó en producción esta revisión. Verificado con: apps/web/src/components/file-detail-panel.tsx; apps/web/src/components/file-viewer.tsx; apps/web/src/pages/files.tsx; apps/api/src/pages/api/files/[id]/download.ts. Comprobación puntual el 23/10/2026: handleDownload de apps/web/src/pages/files.tsx y los enlaces Descargar de apps/web/src/components/file-detail-panel.tsx y apps/web/src/components/file-viewer.tsx omiten el token personal del archivo; apps/api/src/pages/api/files/[id]/download.ts exige ut para el full_lock propio, pero resuelve accesos a carpetas antecesoras por identidad del usuario. Se conserva la fecha de revisión completa; sin descarga en producción.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "verificar archivo descargado",
    "preparar y verificar descarga",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "83ee361d079f4f975977131c77095492a280f07857c6633338713916225f5f8b"
}
---
La acción **Descargar** de un archivo abre `/api/files/:id/download`. Comprueba pertenencia, acceso a Archivos, permiso `download_files`, confinamiento, estado oculto y bloqueos. Si se acepta, redirige a una URL firmada del objeto válida durante 300 segundos. Descargar no altera el elemento de dosya.

**Detalles del archivo** de dosya muestra el nombre guardado y un tamaño legible. Úsalos para identificar el resultado del navegador. dosya no muestra ni adjunta una suma de comprobación para esta comparación manual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" alt="Verificación de archivo en cuatro pasos: abrir File details, anotar nombre y tamaño de dosya, descargar y comparar la copia local antes de abrirla." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anota nombre de origen y tamaño mostrado en <strong>Detalles del archivo</strong> y compáralos con la descarga local completada del navegador. <a class="workflow-map-full" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Archivos**, selecciona el elemento previsto y abre **Detalles del archivo**. Anota nombre completo, extensión y **Tamaño** mostrado.
2. Confirma que ves el archivo actual, no una versión histórica: descargar una versión puede dar otro tamaño en bytes.
3. Elige **Descargar** y espera a que el navegador complete la transferencia. Reinicia desde Archivos si la redirección firmada de 300 segundos caducó.
4. En la lista de descargas o las propiedades del sistema operativo, compara el nombre guardado con el de dosya. El navegador puede añadir un sufijo si ya existe localmente.
5. Compara bytes locales o tamaño formateado con **Detalles del archivo**, admitiendo solo el redondeo de las unidades legibles.
6. Abre la copia local en una aplicación de confianza e inspecciona contenido representativo antes de usarla, compartirla o borrar otra copia.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Lista Files de dosya con nombres y columna Size antes de verificar una descarga local." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La lista de Archivos aporta el nombre de origen y el tamaño mostrado para comparar la descarga local. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El archivo local corresponde al elegido en dosya: reconoces su nombre original, el tamaño concuerda con Detalles del archivo tras redondear unidades y una aplicación de confianza lo lee. El origen sigue en su espacio de trabajo.

Un sufijo local como `report (1).pdf` suele evitar sobrescribir un archivo existente. Verifica tamaño y contenido antes de suponer un renombrado en dosya. **This file is view-only and cannot be downloaded** exige otro elemento o que un miembro autorizado cambie el bloqueo. Ante **This file is locked. Enter the lock password to access it**, la API directa necesita el token personal de desbloqueo emitido para ese archivo en la solicitud. El menú de Archivos, el botón Descargar de detalles y Descargar de la cabecera del visor no lo envían. Desbloquear la vista previa y pulsarlos de nuevo no basta. Usa un cliente que envíe el token válido o pide a un gestor con permiso que quite el bloqueo solo si se pretende permitir la descarga normal. Las carpetas antecesoras con contraseña usan un acceso personal distinto, resuelto por tu cuenta.

## Guías relacionadas

- [Descarga el archivo de origen que vas a verificar](/uploading/download-files)
- [Verifica un archivo comprimido ZIP de dosya descargado](/uploading/verify-downloaded-archive)
