---
{
  "articleId": "hc-lightroom-resume-archive-upload",
  "locale": "es",
  "revision": 1,
  "title": "Reanuda una subida interrumpida al archivar con Lightroom",
  "summary": "Reanuda el archivado de originales de Lightroom dentro del plazo de sesión de 23 horas, omite partes completadas y verifica tamaño guardado y recuentos del resumen.",
  "category": "integrations",
  "articleSlug": "lightroom-resume-archive-upload",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/tests/archive_test.lua y apps/lightroom/tests/upload_test.lua. No se probó en producción el comportamiento de «Reanuda una subida interrumpida al archivar con Lightroom». Esta revisión está pendiente de publicación. Comprobación limitada del código el 23/10/2026: apps/lightroom/dosya.lrdevplugin/Info.lua llama al servicio dosya Archive (originals) y apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua etiqueta la raíz como Folder in dosya. Solo se corrigieron esos controles citados. No cambia el comportamiento de sesión. No se subió nada a producción.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "reanudar subida al archivar con Lightroom",
    "exportar y archivar en Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe86fac8e362a6705bcc11c6f2d4ec93dcc05ddbcca4ee1f4acf88ee4a696135"
}
---
La exportación **dosya Archive (originals)** lee directamente los originales sin generar imágenes. Los que superan el máximo de subida única usan una sesión multiparte identificada por ruta, tamaño en bytes y fecha de modificación. Otra exportación idéntica puede continuar con las partes que faltan.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" alt="Cuatro pasos: conserva el original interrumpido, reinicia antes de 23 horas, lee el resumen del archivado y confirma nombre y tamaño." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: conserva el original interrumpido, reinicia antes de 23 horas, lee el resumen del archivado y confirma nombre y tamaño. <a class="workflow-map-full" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Conserva el original interrumpido en la misma ruta, con el mismo tamaño y fecha de modificación. Cambiar uno de esos valores crea deliberadamente otra identidad de subida.
2. Vuelve a abrir **Export** de Lightroom Classic, elige **dosya Archive (originals)** y conserva **Folder in dosya** y la opción de archivos asociados XMP.
3. Inicia otra exportación antes de que la sesión guardada lleve 23 horas inactiva. El complemento consulta su estado en dosya y omite partes aceptadas.
4. Deja Lightroom abierto hasta que cada original indique éxito o un fallo concreto. Si faltan bytes locales, muestra **Could not read the local file (…)**, sin subir un archivo vacío.
5. Lee el resumen **dosya archive**: **Archived _ files, skipped _ already in dosya, failed _.** Informa aparte de copias virtuales y fotos que no se intentaron.
6. En dosya, confirma nombre exacto y tamaño guardado en bytes del original. La finalización rechaza el resultado con **Size check failed** si difieren los tamaños del servidor y local.

Los archivos de hasta 50 MiB suelen usar subida única. Una sesión de Lightroom con búfer puede reducir ese máximo a 8 MiB. Los mayores usan multiparte. Se omite un original del mismo nombre y tamaño ya presente. Un archivo asociado XMP solo se omite si coincide además su SHA-256 guardado: editarlo puede conservar su tamaño.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Reanuda una subida interrumpida al archivar con Lightroom»: tarjeta de integración de Lightroom Classic con una ilustración de diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Reanuda una subida interrumpida al archivar con Lightroom»: tarjeta de integración de Lightroom Classic con una ilustración de diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La subida multiparte interrumpida compatible continúa sin reenviar partes aceptadas y borra su sesión guardada al completarse. Omite originales ya completados sin cambios, conserva intactos los originales locales y el resumen da cuenta de cada foto elegida.

Una sesión caducada, fallida, ausente o no coincidente inicia otra subida. Repetir no evita fallos de cuota, autenticación ni los que detienen el lote. Resuelve la causa indicada antes de volver a exportar.

## Guías relacionadas

- [Configura la publicación de Lightroom](/integrations/lightroom-configure-publish-service)
- [Reanuda una subida interrumpida](/uploading/progress-and-states)
