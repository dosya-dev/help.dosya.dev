---
{
  "articleId": "hc-remote-download-errors",
  "locale": "es",
  "revision": 2,
  "title": "Resuelve un fallo de descarga remota",
  "summary": "Usa el aviso inicial o el motivo exacto de la fila fallida para distinguir fallos de URL, tamaño, cuota, bloqueo, origen, HTTP y red antes de crear otra tarea.",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local de «Resuelve un fallo de descarga remota» con la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/types.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores API correspondientes. No se describen funciones sin publicar. Revisado el 2026-12-18 para los límites de descargas remotas según el plan, en apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "errores de descarga remota",
    "operaciones de descarga remota",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce576076e0adbd17aa26e23f6617e03a7135591906f6053a0521198b56482025"
}
---
Los fallos de descarga remota ocurren antes del envío o después de crear la tarea. Los rechazos iniciales aparecen en el aviso **No se pudo iniciar la descarga.**. Los fallos de transferencia quedan en una fila **Con error** con un motivo concreto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" alt="Cuatro pasos para una descarga remota: distingue el aviso inicial del fallo de una tarea. Una creación rechazada no tiene fila. Comprueba tamaño y validadores para reanudar: necesita rangos y ETag fuerte. Corrige el origen o la red si se puede reintentar y crea una tarea nueva. Verifica Completada y los bytes del archivo de destino antes de ocultar el historial." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos para una descarga remota: distingue el aviso inicial del fallo de una tarea. Una creación rechazada no tiene fila. Comprueba tamaño y validadores para reanudar: necesita rangos y ETag fuerte. Corrige el origen o la red si se puede reintentar y crea una tarea nueva. Verifica Completada y los bytes del archivo de destino antes de ocultar el historial. <a class="workflow-map-full" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

| Mensaje publicado | Significado |
| --- | --- |
| **Dirección no permitida** | La URL o una redirección incumple las reglas de direcciones HTTPS públicas. |
| **No es un enlace directo a un archivo** | La comprobación recibió HTML o XHTML. |
| **Tamaño de archivo desconocido** | No se obtuvo un total positivo seguro de `Content-Range` o `Content-Length`. |
| **Archivo demasiado grande** | El origen supera 1 TB en modo de rangos reanudable o 10 GiB en modo de flujo. |
| **Almacenamiento insuficiente** | No se pudo reservar cuota de destino al enviar o completar. |
| **El archivo ha cambiado en el servidor de origen** | El validador o el número de bytes cambió tras la comprobación. |
| **No se pudo conectar con el origen.** | Se agotaron los reintentos de red. |
| **El destino es una copia de seguridad bloqueada** | El registro final apuntaba a una rama de copias de seguridad de WordPress bloqueada. |
| **El origen devolvió HTTP N** | El origen devolvió ese estado definitivo. |

## Antes de empezar

Mantén visible la fila fallida y anota nombre, hora de inicio, progreso en bytes y motivo exacto. La tabla muestra como máximo las 50 tareas más recientes sin ocultar.

## Pasos

1. Distingue si el error apareció en el aviso inicial o en una fila creada. Esto determina si hubo transferencia y si cuenta para el máximo diario.
2. Para errores de URL, valida acceso HTTPS directo, DNS público, redirecciones, tipo de contenido de respuesta y tamaño positivo fiable.
3. Para **Archivo demasiado grande**, usa un origen que admita rangos y tenga ETag fuerte para archivos de hasta 1 TB. En caso contrario, el máximo de una sola pasada es 10 GiB.
4. Ante cuota o bloqueo, libera capacidad o elige una carpeta sin bloquear antes de reintentar. La tarea fallida no tiene acción Retry.
5. Ante fallos de red o HTTP, corrige primero el origen. Las respuestas reintentables `429` y `5xx` usan esperas de 5, 10, 20, 40 y 80 segundos. El sexto fallo es definitivo.
6. Inicia una tarea de sustitución, observa las actualizaciones cada tres segundos y verifica **Completada** y el archivo de destino antes de ocultar la fila anterior.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia de «Resuelve un fallo de descarga remota»: página general de descargas remotas de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve un fallo de descarga remota»: página general de descargas remotas de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La solicitud corregida crea otra tarea en cola o muestra el límite restante con su mensaje exacto. Las filas fallidas no se reanudan. La recuperación consiste en enviar una nueva tarea.

Los límites dependen del plan del propietario del espacio de trabajo. Con el plan gratuito, o con un plan de pago cuyo pago ha vencido, un espacio de trabajo puede tener tres descargas a la vez y crear 20 tareas en un periodo móvil de 24 horas. Los planes de pago y las pruebas pueden tener 30 a la vez por espacio de trabajo y no tienen recuento diario por espacio de trabajo. En todos los planes, una cuenta puede crear hasta 1000 tareas en un periodo móvil de 24 horas entre todos los espacios de trabajo de los que es propietaria, y podemos acordar contigo otra cifra si necesitas más. La franja bajo el cuadro del enlace indica qué recuento se aplica y cuánto se ha usado. Ocultar una fila terminada no la resta de estos recuentos.

## Guías relacionadas

- [Descarga una URL remota](/integrations/remote-download)
- [Comprende los límites de almacenamiento](/uploading/storage-usage)
