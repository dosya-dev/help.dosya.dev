---
{
  "articleId": "hc-webhook-delete-endpoint",
  "locale": "es",
  "revision": 1,
  "title": "Elimina un punto de conexión de webhook sin uso",
  "summary": "Exporta las pruebas de envío que necesites y elimina el punto de conexión de webhook elegido. Su historial y sus reintentos pendientes se borran definitivamente.",
  "category": "developers",
  "articleSlug": "webhook-delete-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/index.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/lib/webhooks/guard.ts, apps/api/src/lib/notifications/integrations.ts. No se probó en producción «Elimina un punto de conexión de webhook sin uso». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "eliminar punto de conexión de webhook",
    "gestión de puntos de conexión de webhooks",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "1e03ee7cbed1a2f8c4efa498a5174f6bd60a14e948a490f0c5e2b8a2c6a16bc5"
}
---
Eliminar un punto de conexión de webhook borra su historial y reintentos pendientes, además de detener eventos nuevos. Exporta antes las pruebas que necesites. dosya no permite restaurarlo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" alt="Cuatro paneles: abrir el punto de conexión exacto, exportar pruebas de envío, revisar el aviso irreversible de Eliminar webhook y confirmar su eliminación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: abrir el punto de conexión exacto, exportar pruebas de envío, revisar el aviso irreversible de Eliminar webhook y confirmar su eliminación. <a class="workflow-map-full" href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-delete-endpoint-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión de forma interactiva, elige el espacio de trabajo y abre **Integraciones → Webhooks**. Tu rol debe incluir `manage_settings`. Una solicitud de API con clave de ámbito limitado necesita **Acceso completo**.
2. Identifica el punto de conexión por su URL HTTPS completa, descripción, tipos de evento suscritos y estado **Activo** o **Desactivado**. No te guíes por su posición: se muestran primero los más recientes.
3. Abre **Envíos** y guarda los IDs de evento, estados de respuesta, número de intentos o pruebas de fallo que necesite tu auditoría. La eliminación borra todas las filas de envío de ese punto de conexión.
4. Selecciona **Eliminar** en la tarjeta. En **Eliminar webhook**, verifica la URL y lee `No se puede deshacer y se perderá el historial de envíos.`
5. Pulsa el botón destructivo **Eliminar**. La API borra las filas de envío y el punto de conexión juntos. Impide crear nuevos envíos y seleccionar sus reintentos. No cancela un intento ya seleccionado o iniciado por un proceso de trabajo. El receptor aún puede recibir una última solicitud en curso.
6. Confirma **Webhook eliminado**, recarga la página y genera un evento controlado suscrito solo si es seguro. No debe aparecer otra fila para ese punto de conexión. Ten en cuenta la última solicitud en curso. La misma URL receptora aún puede recibir solicitudes de otro punto de conexión activo que la use.

Eliminar uno sin uso puede dejar margen para otro dentro de estos límites: 16 puntos de conexión por espacio de trabajo y tres en total para un usuario del plan gratuito entre todos sus espacios. Otros administradores del espacio reciben un aviso en la aplicación.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Elimina un punto de conexión de webhook sin uso»: API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Elimina un punto de conexión de webhook sin uso»: API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Desaparecen la tarjeta y su historial de envíos guardado. dosya no crea filas de envío futuras para ese punto de conexión ni selecciona más reintentos suyos. Un intento ya en curso aún puede llegar una vez al receptor.

**No se pudo eliminar** indica que el punto de conexión puede existir aún. Recarga antes de reintentar para que una respuesta retrasada no te haga actuar sobre otra fila.

**El control no está disponible.** Confirma el espacio de trabajo y pide un rol con `manage_settings`. No tiene que llamarse propietario o administrador: un rol personalizado también puede tener ese permiso.

## Guías relacionadas

- [Crea un webhook](/developers/webhook-create)
- [Inspecciona los envíos](/developers/webhook-deliveries)
