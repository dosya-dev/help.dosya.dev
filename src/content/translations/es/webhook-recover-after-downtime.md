---
{
  "articleId": "hc-webhook-recover-after-downtime",
  "locale": "es",
  "revision": 1,
  "title": "Recupera los envíos tras una caída del receptor de webhooks",
  "summary": "Restablece el receptor de webhooks, compruébalo con una prueba controlada, reactiva el punto de conexión y reenvía los eventos fallidos necesarios sin duplicarlos.",
  "category": "developers",
  "articleSlug": "webhook-recover-after-downtime",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/health.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/web/src/pages/integrations/webhooks.tsx. No se probó en producción «Recupera los envíos tras una caída del receptor de webhooks». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "recuperar webhooks tras caída del receptor",
    "fiabilidad del receptor de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "46dec69ff106807160ddd4d28a7cfb83bd981d2bcf01c6f8b79138aaa8b2b7ca"
}
---
Recuperar el receptor implica dos tareas distintas: reanudar los envíos futuros y decidir qué eventos fallidos anteriores aún deben reenviarse. Reactivar un punto de conexión no procesa su cola de fallos definitivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" alt="Cuatro paneles: restablecer el receptor, comprobarlo con el punto de conexión desactivado, reactivar los envíos y reenviar solo los eventos fallidos necesarios." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: restablecer el receptor, comprobarlo con el punto de conexión desactivado, reactivar los envíos y reenviar solo los eventos fallidos necesarios. <a class="workflow-map-full" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Restablece el receptor HTTPS público. Confirma que verifica con la clave secreta de firma actual, guarda un evento de forma persistente y responde con 2xx antes de diez segundos.
2. Localiza el punto de conexión en **Integraciones → Webhooks**. Un incidente prolongado muestra **Desactivado automáticamente tras varios fallos.**, el número de intentos fallidos, la hora de desactivación y **Reactivar**.
3. Aún desactivado, elige **Enviar evento de prueba**. La ruta de prueba envía una solicitud real firmada incluso si `active` es false. Abre **Envíos** y espera a que la nueva fila muestre **Correcto**. No te fíes solo del aviso de puesta en cola.
4. Selecciona **Reactivar** solo tras comprobarlo. La actualización borra `consecutive_failures` y `disabled_at`, pero no cambia envíos ya marcados **Con error**.
5. Revisa el historial del más reciente al más antiguo. Elige **Reenviar** solo en eventos que aún necesite el receptor. Cada reenvío crea otro ID de envío y conserva el ID de evento y sus datos. Debes tener activa la eliminación de duplicados por ID de evento.
6. Produce un evento controlado de un tipo suscrito y verifica **Correcto** en su envío normal. Comprueba el estado recuperado una sola vez y documenta los eventos fallidos que decidas no reenviar.

Cada envío tiene como máximo seis intentos: el inicial y otros tras 30 segundos, 2 minutos, 10 minutos, 1 hora y 6 horas. Quince intentos fallidos consecutivos en un punto de conexión lo desactivan. Una revisión de salud posterior, cada diez minutos, marca sus filas pendientes como fallidas con `endpoint auto-disabled after sustained delivery failure`. Cada revisión examina hasta 50 puntos de conexión con problemas. En un incidente grande pueden hacer falta más revisiones para dar por finalizadas todas las colas de puntos de conexión desactivados.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia de «Recupera los envíos tras una caída del receptor de webhooks»: página de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Recupera los envíos tras una caída del receptor de webhooks»: página de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El receptor reparado supera una prueba controlada antes de reanudar el tráfico futuro. Reactivarlo borra los contadores del incidente. Los eventos anteriores elegidos manualmente se recuperan sin duplicar cambios en el sistema receptor.

**Una fila sigue fallida tras reactivar.** Es lo previsto. Comprueba el efecto del evento en la aplicación y usa **Reenviar** para ese evento concreto.

**La prueba funciona, pero no llegan eventos nuevos.** Confirma que la tarjeta indica **Activo**, que siguen seleccionados los tipos de evento previstos y que la acción ocurrió en el mismo espacio de trabajo.

## Guías relacionadas

- [Verifica firmas de webhooks](/developers/webhook-signatures)
- [Inspecciona los envíos](/developers/webhook-deliveries)
