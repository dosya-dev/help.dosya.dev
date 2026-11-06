---
{
  "articleId": "hc-upload-record-failure-details",
  "locale": "es",
  "revision": 1,
  "title": "Anota datos útiles de una subida fallida",
  "summary": "Antes de vaciar la cola, anota el error exacto, nombre y tamaño del archivo, destino, espacio de trabajo, hora, estado del navegador y resultado del reintento.",
  "category": "uploading",
  "articleSlug": "upload-record-failure-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026; no se probó en producción esta revisión. Verificado con: apps/web/src/pages/uploads.tsx; apps/web/src/components/uploads/upload-dock.tsx; apps/web/src/lib/upload-runner.ts; apps/web/src/lib/upload-persistence.ts; apps/web/src/stores/uploads.ts. Corrección puntual comprobada el 23/10/2026 con apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts y apps/web/src/pages/uploads.tsx. Se corrigieron unidades binarias de subidas multiparte y se distinguió el destino original de filas conservadas de las opciones actuales para nuevas filas, donde procedía. La fecha de revisión completa y las capturas conservan su alcance original. Sin subidas en producción.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "anotar detalles de subida fallida",
    "datos de recuperación de subida",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "8a2ddd65da2e84f5940109f4254e7792473e04ed87b136c514ef7b3e9d058cbe"
}
---
La fila de subida fallida muestra nombre del archivo de origen, tamaño formateado, **Error** y el mensaje de servidor o red que causó el fallo. La web no muestra un ID de solicitud para estas filas. No inventes uno ni copies cookies de sesión, claves de API, URL de subida o contenido de archivos en una nota de soporte.

Anota las pruebas antes de elegir **Quitar completadas**, **Borrar** o **Quitar**, cerrar sesión o recargar. La cola puede conservar hasta 50 filas recientes, pero no los objetos `File` del navegador. Un fallo guardado sigue en **Error** tras recargar, sin poder reintentar hasta que la recuperación en lote deje los fallos sin bytes en **Interrumpido**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" alt="Pruebas de subida en cuatro pasos: fila fallida conservada, mensaje rojo exacto, captura con datos ocultos y secuencia Retry all failed y Resume tras recargar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva la fila fallida y el error exacto. Tras recargar, usa <strong>Reintentar los fallidos</strong> para pasar a <strong>Interrumpido</strong> antes de reanudar la fila prevista. <a class="workflow-map-full" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Expande **Cola de subida** o el panel de subidas y deja visible la fila fallida. No pulses aún **Quitar completadas**, **Borrar** ni **Quitar**.
2. Copia el mensaje rojo exacto, con cifras y puntuación, por ejemplo **Error de red**, un rechazo de extensión del espacio de trabajo o un límite de almacenamiento.
3. Anota nombre, tamaño mostrado, espacio de trabajo y destino originales de esa fila, fecha y hora locales con zona horaria y si falló antes o después de empezar el progreso. El control actual **Carpeta** afecta a filas nuevas y puede no coincidir ya con el destino de la fallida.
4. Indica que usabas la página web **Subidas** de dosya, las versiones del navegador y sistema operativo y si recargaste o cambiaste de cuenta tras seleccionar los archivos.
5. Captura solo la fila fallida y el contexto de destino. Oculta correos o nombres de archivos vecinos que soporte no necesite.
6. Si la fila conserva sus bytes, pulsa su **Reintentar** una vez y anota el resultado. Si no permite reintentar tras recargar, registra ese estado antes de usar **Reintentar los fallidos**: cambia todas las filas **Error** sin bytes a **Interrumpido** y puede volver a poner en cola otros fallos que aún tengan bytes.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Página Upload files de dosya con recovery-example.txt, 49 B, Network error, estado Error y controles Retry en la cola y el panel de subidas." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Esta vista muestra las pruebas útiles: archivo, tamaño, texto exacto <strong>Error de red</strong>, destino y acción <strong>Reintentar</strong> disponible. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las pruebas identifican una operación fallida sin revelar secretos: texto exacto de la fila, metadatos de origen, destino, espacio de trabajo, zona horaria, entorno del cliente y resultado del reintento controlado.

Si Reintentar está desactivado con **Vuelve a añadir el archivo para subirlo. Esta pestaña ya no tiene su contenido.**, anota ese estado. Usa **Reintentar los fallidos** para dejar todas las filas Error sin bytes en **Interrumpido**. Después usa **Reanudar** en esa fila y elige un archivo con el mismo nombre y tamaño. No hay control por fila de Error a Interrumpido. Ante **Ese archivo no coincide: el nombre o el tamaño son distintos.**, conserva la fila original y busca el origen exacto usado antes. Quitar una fila solo borra su registro de cola local, no un archivo guardado correctamente en dosya.

## Guías relacionadas

- [Resuelve una subida fallida](/troubleshooting/failed-upload)
- [Cancela una subida con seguridad](/uploading/cancel-upload)
