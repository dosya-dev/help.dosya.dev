---
{
  "articleId": "hc-lightroom-archive-xmp-sidecars",
  "locale": "es",
  "revision": 1,
  "title": "Archiva originales de Lightroom con sus archivos XMP asociados",
  "summary": "Archiva los bytes originales de las fotos con sus XMP actuales, conoce las comprobaciones exactas de omisión y verifica en dosya el árbol completo de carpetas de Lightroom.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-xmp-sidecars",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026 frente a apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua. No se probó en producción «Archiva originales de Lightroom con sus archivos XMP asociados»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "archivar archivos XMP asociados de Lightroom",
    "exportación y archivo de originales de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "151bd87f51595f634878b3c85d7a13679282d1545f2363f074e0b7bb06881e5d"
}
---
El servicio de exportación **dosya Archive (originals)** omite el renderizado y lee la ruta de origen de cada original maestro. Con **Include XMP sidecar files** activo, también sube el archivo `.xmp` contiguo si existe. Omite las copias virtuales porque comparten un original maestro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" alt="Cuatro pasos para archivar originales de Lightroom con XMP: elige dosya Archive originals y confirma el espacio de trabajo. Fija Folder in dosya y mantén Include XMP sidecar files marcado. Elige reglas de omisión: exige contenido idéntico para XMP existentes. Verifica cada original y XMP actual en la carpeta de dosya que reproduce la estructura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Elige dosya Archive originals y confirma el espacio de trabajo previsto» y acaba en «Verifica cada original y XMP actual en la carpeta de dosya que reproduce la estructura». <a class="workflow-map-full" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el diálogo de exportación de Lightroom Classic, elige **dosya Archive (originals)** y confirma que la conexión apunta al espacio de trabajo previsto.
2. Fija **Folder in dosya**, por defecto **Lightroom Originals**, y deja **Include XMP sidecar files** marcado.
3. Elige la opción de omitir archivos existentes: los originales se comparan por nombre y tamaño; los XMP asociados requieren un hash de contenido idéntico.
4. Para actualizar un `.xmp` existente, compáralo primero y renombra o elimina el archivo asociado antiguo de dosya: al archivar se mantiene el nombre original y no se puede sobrescribir.
5. Lee el resumen final **dosya archive**: recuentos de archivados, ya presentes, con error, copias virtuales y no intentados, más errores agrupados.
6. Abre la carpeta de dosya que reproduce la estructura y verifica cada original y `.xmp` actual aplicable, incluidos los asociados actualizados cuyo nombre anterior hayas liberado.

Los archivos locales nunca se mueven ni se eliminan. Si falta el archivo asociado, no se añade una segunda subida. Se mantienen los nombres originales: si un archivo asociado ha cambiado y su nombre está ocupado, no se omite por idéntico; da error y explica que no se creó una copia renombrada. Tras tres errores de red consecutivos, las fotos restantes figuran como no intentadas y puedes exportarlas de nuevo.

## Resultado esperado

Cada original maestro no virtual archivado correctamente está en la ruta reproducida, con bytes idénticos. El resumen informa de cada archivo asociado ausente, idéntico o con nombre liberado. Acaba con **Your local files were not changed.**

## Guías relacionadas

- [Configura la publicación en Lightroom](/integrations/lightroom-configure-publish-service)
- [Reanuda una subida interrumpida](/uploading/progress-and-states)
