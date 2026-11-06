---
{
  "articleId": "hc-upload-retry-one-item",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta la subida de un archivo con error",
  "summary": "Reintenta una fila con error mientras la pestaña conserve el archivo, o vuelve a elegir el original con el mismo nombre y tamaño tras recargar, sin alterar lo completado.",
  "category": "uploading",
  "articleSlug": "upload-retry-one-item",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-15; no se probó el comportamiento en producción para esta revisión. Verificado con: apps/web/src/pages/uploads.tsx; apps/web/src/components/uploads/upload-dock.tsx; apps/web/src/lib/upload-runner.ts; apps/web/src/stores/uploads.ts; apps/api/src/pages/api/upload/init.ts.",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "reintentar la subida de un archivo",
    "detalles de recuperación de subidas",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccbe6972e79352dc91a464f40d7d929b7235b0d2f6f1b10b98b976ab048cac17"
}
---
Usa **Reintentar** en la fila de un elemento con **Error** mientras esta pestaña conserve los bytes del archivo. Solo esa fila vuelve a la cola. Las completadas siguen igual y el error anterior se borra durante el nuevo intento. **Reintentar los fallidos** es una acción aparte para el lote.

Tras recargar, una fila con **Error** conserva ese estado, pero pierde los bytes del archivo y su botón Reintentar queda desactivado. **Reintentar los fallidos** procesa todas las filas con Error: las que no tienen bytes pasan a **Interrumpido** y las que los conservan vuelven a la cola. Solo entonces aparece **Reanudar** en cada fila interrumpida. Una sesión multiparte conserva las partes registradas por el servidor. Una subida con un solo PUT empieza desde cero.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" alt="Mapa de reintento de subida en cuatro pasos: revisar el error, corregirlo, pasar las filas sin bytes a interrumpidas tras recargar y verificar la reanudación de una fila." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrige primero la causa. Tras recargar, usa <strong>Reintentar los fallidos</strong> para pasar de Error a Interrumpido y después <strong>Reanudar</strong> solo en la fila prevista. <a class="workflow-map-full" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Despliega **Cola de subida** y lee todo el mensaje de la fila con error antes de decidir si otro intento puede funcionar.
2. Corrige la causa: recupera la conexión, libera almacenamiento, cambia el archivo a una extensión permitida, desbloquea el destino u obtén el permiso necesario.
3. Si la fila aún ofrece **Reintentar**, pulsa ese control una vez. Solo esta opción permite reintentar una única fila con Error antes de recargar.
4. Si Reintentar está desactivado tras recargar, elige **Reintentar los fallidos**, teniendo en cuenta que afecta a todas las filas con Error. Las filas sin bytes pasan a **Interrumpido**. Después, elige **Reanudar** en la fila prevista y selecciona el archivo local con el mismo nombre y tamaño en bytes.
5. Descarta cualquier archivo parecido que provoque **Ese archivo no coincide: el nombre o el tamaño son distintos.** Comprueba que la fila reanudada pasa por **En cola** y muestra el porcentaje, mientras las completadas siguen en **Hecho**.
6. Cuando llegue a **Hecho**, elige **Ver archivo** o **Ir a la ubicación** y compara el nombre del destino y el tamaño mostrado con el original.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Cola de subida de dosya con recovery-example.txt en estado de error por un error de red y una acción para reintentar esa fila." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>El control <strong>Reintentar</strong> junto al archivo con error permite recuperar solo ese intento. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Reintentar en una fila devuelve a la cola solo la fila seleccionada. Tras recargar, la recuperación del lote puede devolver a la cola todas las filas con error que conserven bytes y deja los demás en Interrumpido. Reanudar actúa entonces sobre una sola fila. Un intento correcto llega a **Hecho** sin reiniciar las transferencias ya completadas.

El cliente espera tres segundos y reintenta automáticamente hasta cinco veces cuando se rechaza la subida por el límite de simultaneidad del espacio de trabajo. Después muestra el error. No pulses Reintentar repetidamente durante esa espera en cola. Cancelar detiene las solicitudes activas y marca la fila como **Cancelado**; quitarla solo borra la entrada de la cola. Un reintento con el mismo nombre puede crear otra versión si ya hay un elemento con ese nombre en el destino.

## Guías relacionadas

- [Soluciona una subida con error](/troubleshooting/failed-upload)
- [Cancela una subida de forma segura](/uploading/cancel-upload)
