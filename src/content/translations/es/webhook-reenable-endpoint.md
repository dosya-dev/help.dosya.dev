---
{
  "articleId": "hc-webhook-reenable-endpoint",
  "locale": "es",
  "revision": 1,
  "title": "Reactiva un webhook tras varios fallos",
  "summary": "Repara y prueba el receptor de webhooks desactivado automáticamente antes de reactivarlo. Reenvía después solo los eventos fallidos que aún necesite el sistema receptor.",
  "category": "developers",
  "articleSlug": "webhook-reenable-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx. No se probó en producción «Reactiva un webhook tras varios fallos». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "reactivar punto de conexión de webhook",
    "gestión de puntos de conexión de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c11bccfb1a0fa506879587a4c04f329b4c7d84c6844d366e145ad267337c621"
}
---
dosya desactiva un webhook tras 15 intentos de envío fallidos consecutivos. Comprueba primero el receptor. La ruta de prueba puede llamar al punto de conexión desactivado sin reabrir el tráfico normal de eventos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" alt="Cuatro paneles: reparar el receptor desactivado automáticamente, probarlo aún desactivado, confirmar Correcto y elegir Reactivar para eventos futuros." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: reparar el receptor desactivado automáticamente, probarlo aún desactivado, confirmar Correcto y elegir Reactivar para eventos futuros. <a class="workflow-map-full" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Integraciones → Webhooks** en el espacio de trabajo afectado. Busca la tarjeta **Desactivado** con **Desactivado automáticamente tras varios fallos.**. Anota el número de fallos y la hora de desactivación indicados.
2. Repara DNS, TLS, el enrutamiento, la verificación de firma, la cola persistente y la respuesta. La URL debe seguir siendo HTTPS público y el receptor debe responder con 2xx en diez segundos.
3. Selecciona **Enviar evento de prueba** sin reactivar aún el punto de conexión. dosya crea una muestra `file.uploaded` firmada e indica **Evento de prueba enviado — Consulta el resultado en el registro de envíos de abajo.**
4. Abre **Envíos** y espera a que esa nueva fila muestre **Correcto**. El aviso solo prueba su creación. **Pendiente**, **Con error**, `Error` o una respuesta distinta de 2xx indican que el receptor aún no está listo.
5. Selecciona **Reactivar**. El servidor activa el punto de conexión, pone `consecutive_failures` a cero, quita `disabled_at` e indica **Webhook reactivado**.
6. Genera un evento controlado de un tipo suscrito y verifica otro **Correcto**. Revisa las filas antiguas **Con error** por separado. Activarlo no las restaura ni reenvía.

El umbral cuenta intentos de todo el punto de conexión. Varios eventos con fallos pueden llegar a 15 antes de que uno agote sus seis intentos. Una prueba correcta borra el incidente de fallos activo, pero no activa por sí sola el punto de conexión desactivado.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Reactiva un webhook tras varios fallos»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Reactiva un webhook tras varios fallos»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El receptor demuestra que recibe correctamente una solicitud firmada antes de reanudar el tráfico. El punto de conexión vuelve a **Activo**, sin estado de fallo. Solo se repiten eventos anteriores reenviados expresamente.

**No se pudo volver a activar.** deja el punto de conexión desactivado. Recarga la tarjeta, confirma que el rol sigue teniendo `manage_settings` y reintenta sin enviar pruebas una y otra vez.

**El punto de conexión vuelve a desactivarse.** Revisa el estado de respuesta o error de transporte más reciente. Deja de reactivarlo hasta corregir la causa del fallo del receptor.

## Guías relacionadas

- [Crea un webhook](/developers/webhook-create)
- [Inspecciona los envíos](/developers/webhook-deliveries)
