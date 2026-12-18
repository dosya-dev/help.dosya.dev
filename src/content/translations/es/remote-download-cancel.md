---
{
  "articleId": "hc-remote-download-cancel",
  "locale": "es",
  "revision": 2,
  "title": "Cancela una descarga remota activa",
  "summary": "Cancela una descarga remota en cola o en curso, comprueba si terminó antes de cancelarse y quita su fila final sin borrar un archivo ya completado.",
  "category": "integrations",
  "articleSlug": "remote-download-cancel",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local de «Cancela una descarga remota activa» frente a la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/[id].ts`, `apps/api/src/lib/remote-download/durable-object.ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes. No se describe comportamiento sin publicar. Revisado el 2026-12-18 para los límites de descargas remotas según el plan, en apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "cancelar descarga remota",
    "operaciones de descarga remota",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "a6f2ad1329ac6b395892df84e79f0103405fc73b8281c1cd244a2abbc643691b"
}
---
La X de la tabla publicada de descargas remotas tiene dos funciones: en una fila activa, **Cancelar descarga**; en una completada, fallida o cancelada, **Quitar de la lista**. No hay diálogo de confirmación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" alt="Cuatro pasos para cancelar una descarga remota activa: identifica la fila por nombre y hora y confirma el espacio de trabajo. Pulsa su X una vez si indica Cancelar descarga. Si queda Cancelada, verifica que no se registró un archivo parcial en el destino. Si queda Completada, conserva o borra el archivo por separado. Quitar la fila solo oculta el historial." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos para cancelar una descarga remota activa: identifica la fila por nombre y hora y confirma el espacio de trabajo. Pulsa su X una vez si indica Cancelar descarga. Si queda Cancelada, verifica que no se registró un archivo parcial en el destino. Si queda Completada, conserva o borra el archivo por separado. Quitar la fila solo oculta el historial. <a class="workflow-map-full" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Usa la cuenta de dosya que inició la tarea. Otro miembro recibe **Only the person who started this download can remove it**, aunque pueda ver el espacio de trabajo.

Las tareas en cola, descargando y finalizando están activas. Se intenta cancelar hasta un punto de confirmación definido. Si la tarea termina antes, queda **Completada** y conserva el archivo registrado.

## Pasos

1. Abre **Integraciones → Descarga remota** en el espacio de trabajo desde el que enviaste la tarea. Identifica el nombre del archivo y la hora de inicio.
2. Comprueba que la insignia indica **Queued**, **Downloading** o **Finalizing** y que la ayuda de la X indica **Cancelar descarga**.
3. Pulsa la X una vez. La página envía la cancelación de inmediato, sin otra confirmación.
4. Espera la siguiente actualización, cada tres segundos mientras haya una tarea activa. Lee la insignia resultante, sin dar por hecho que se canceló.
5. Si pasa a **Cancelada**, verifica que no se registró el resultado de esta tarea en la carpeta elegida. Se limpia el almacenamiento parcial de la descarga remota.
6. Si queda **Completada**, conserva o borra el archivo completado por separado. Pulsa la X de la fila final solo si quieres **Quitar de la lista** para ocultar la tarea.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia de «Cancela una descarga remota activa»: página de descargas remotas de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Cancela una descarga remota activa»: página de descargas remotas de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Si la cancelación llega a tiempo, detiene la transferencia, limpia el almacenamiento parcial y deja la fila **Cancelada**. Si termina antes, sigue **Completada** con su archivo intacto. Quitar una fila final solo oculta el historial: no borra un archivo completado ni devuelve el inicio que usó en los recuentos de las últimas 24 horas.

Si la X muestra **No se pudo quitar la descarga.**, recarga el espacio de trabajo y comprueba que has iniciado sesión con la cuenta que empezó la tarea. No pulses repetidamente mientras se resuelve la finalización.

## Guías relacionadas

- [Descarga una URL remota](/integrations/remote-download)
- [Comprende los límites de almacenamiento](/uploading/storage-usage)
