---
{
  "articleId": "hc-cloud-import-retry-failed-items",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta solo los archivos fallidos al importar de la nube",
  "summary": "Recupera archivos fallidos con otra importación solo de los que faltan. La web publicada no tiene botón de reintento por elemento ni lista de problemas.",
  "category": "integrations",
  "articleSlug": "cloud-import-retry-failed-items",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx. No se probó en producción «Reintenta solo los archivos fallidos al importar de la nube». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "reintentar archivos fallidos al importar de la nube",
    "verificar resultado de importación de la nube",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f248d0162706ac947e037ef6e1579867fbb743651d482d564855be0b755a5a"
}
---
No hay acción **Retry failed items** publicada. El servidor reintenta los errores normales de cada elemento hasta tres intentos, descarta de inmediato los rechazos deterministas de políticas e informa de los recuentos finales en el aviso de finalización.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" alt="Cuatro pasos: anota fallidos y omitidos antes de que desaparezca el aviso. Corrige almacenamiento, políticas, conflictos de nombre o acceso al proveedor. Selecciona solo orígenes fallidos o ausentes, nunca la carpeta original. Verifica los archivos recuperados y que no volviste a seleccionar los completados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Anota fallidos y omitidos antes de que desaparezca el aviso» y termina en «Verifica los archivos recuperados y que no volviste a seleccionar los completados». <a class="workflow-map-full" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota fallidos y omitidos del aviso **Importación completada** antes de que desaparezca. Si falla la tarea, aparece **No se pudo importar** con el texto del error.
2. Corrige primero la causa probable: libera almacenamiento, permite la extensión final, aumenta el tamaño máximo de archivo del espacio de trabajo, resuelve nombres repetidos o reconecta el proveedor.
3. Compara la selección del proveedor con la raíz del espacio de trabajo de dosya. Haz una lista solo con archivos ausentes o que sepas que fallaron.
4. Abre la misma cuenta del proveedor y marca directamente cada origen fallido o ausente, sin volver a elegir la carpeta original.
5. Inicia esta importación nueva y sigue su tarjeta. Es otra tarea, no una continuación de la tarea anterior.
6. Tras el aviso del reintento, abre cada archivo recuperado y confirma que no volviste a elegir los originales completados, provocando conflictos de nombre.

La API devuelve hasta 50 filas de problemas fallidos u omitidos por tarea, pero la web actual no muestra ese punto de conexión. Las respuestas 429 del proveedor y las migraciones del espacio de trabajo aplazan la tarea sin gastar un intento del elemento. Otros fallos temporales gastan uno y se vuelven definitivos al tercero.

## Resultado esperado

Una tarea nueva con una selección limitada importa los archivos antes ausentes tras corregir la causa. Los completados siguen siendo copias únicas porque quedaron fuera del reintento.

## Guías relacionadas

- [Sigue el progreso de la importación](/integrations/import-progress)
- [Verifica la estructura de carpetas](/integrations/cloud-import-verify-folders)
