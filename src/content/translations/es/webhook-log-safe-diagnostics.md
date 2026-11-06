---
{
  "articleId": "hc-webhook-log-safe-diagnostics",
  "locale": "es",
  "revision": 1,
  "title": "Registra diagnósticos de webhooks sin secretos",
  "summary": "Registra los campos de evento, envío, tipo, tiempo y estado del webhook. Excluye los datos de firma, los datos privados del evento y los secretos del receptor.",
  "category": "developers",
  "articleSlug": "webhook-log-safe-diagnostics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/sign.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts. No se probó en producción «Registra diagnósticos de webhooks sin secretos». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "diagnósticos de webhooks sin secretos",
    "fiabilidad del receptor de webhooks",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ff1575297296b09a451d64121b95caa9676b1e3382882ea4ee16b923e6a7c6d6"
}
---
Los diagnósticos de webhooks deben explicar un intento sin copiar credenciales ni datos privados. En `share.accessed`, los datos actuales del evento incluyen el token activo del enlace para compartir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" alt="Cuatro paneles: elegir IDs seguros del webhook, ocultar datos del evento y de firma, responder sin datos sensibles y seguir el envío en dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: elegir IDs seguros del webhook, ocultar datos del evento y de firma, responder sin datos sensibles y seguir el envío en dosya. <a class="workflow-map-full" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Tras verificar la firma, crea un registro estructurado con `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, `X-Dosya-Event-Type`, la hora del receptor, el resultado de verificación y un ID interno de correlación o de cola.
2. Excluye la clave secreta de firma del punto de conexión, `X-Dosya-Signature` sin modificar, los datos de autorización y el cuerpo completo. Los datos de subida y eliminación contienen IDs y nombres de archivo. Los de acceso a enlaces incluyen `share_id` y un `token` que da acceso a quien lo posee.
3. Si hace falta contexto del evento, permite solo campos sin secretos según su tipo y oculta los valores sensibles antes de registrarlos. No dependas de un serializador JSON general que pueda añadir automáticamente campos futuros al registro.
4. Devuelve un 2xx vacío o sin datos sensibles tras guardar el evento de forma persistente. dosya guarda los primeros 500 caracteres de respuesta. El cuerpo puede revelar datos en **Envíos recientes** aunque los registros de la aplicación no los contengan.
5. Ante un fallo, registra la clase de excepción local y el ID interno de seguimiento, no los datos del evento. dosya registra por separado el estado HTTP, un fragmento de la respuesta o el error de transporte si no llega respuesta.
6. Abre **Integraciones → Webhooks → Envíos** y localiza una prueba controlada por tipo de evento, fecha de creación, estado, intentos y próximo reintento. Confirma que ni el registro del receptor ni la descripción emergente de la respuesta de dosya muestran secretos.

Todas las solicitudes salientes también llevan `Content-Type: application/json` y `User-Agent: dosya-webhooks/1`. Son datos de transporte útiles, pero no autentican el envío.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia de «Registra diagnósticos de webhooks sin secretos»: página de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Registra diagnósticos de webhooks sin secretos»: página de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El equipo puede seguir un webhook desde dosya al receptor con IDs de evento, envío y tarea interna. Los registros y fragmentos de respuesta guardados omiten claves secretas de firma, tokens para compartir, datos de archivos y otro contenido confidencial.

**Aparece texto privado en Respuesta.** Quítalo del cuerpo de respuesta del receptor y despliega el cambio. Evita copiar el fragmento existente a solicitudes de soporte o chats.

**Un fallo no tiene estado HTTP.** Trata el error guardado como un fallo de DNS, TLS, red o tiempo de espera agotado. Relaciónalo con el ID de seguimiento de la plataforma receptora.

## Guías relacionadas

- [Verifica firmas de webhooks](/developers/webhook-signatures)
- [Inspecciona los envíos](/developers/webhook-deliveries)
