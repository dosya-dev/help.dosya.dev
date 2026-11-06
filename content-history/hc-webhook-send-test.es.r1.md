---
{
  "articleId": "hc-webhook-send-test",
  "locale": "es",
  "revision": 1,
  "title": "Envía un webhook de prueba",
  "summary": "Envía la muestra firmada file.uploaded de dosya, revisa el receptor y Envíos recientes, y distingue una prueba en cola de una respuesta correcta.",
  "category": "developers",
  "articleSlug": "webhook-send-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts. No se probó en producción «Envía un webhook de prueba». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "enviar webhook de prueba",
    "gestión de puntos de conexión de webhooks",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea8aed8dfafd656fc1a0a3ba1fb93926526334c35cf85ab6453acbf829c3a695"
}
---
Una prueba es un envío real de webhook firmado. El aviso inmediato confirma su creación, no el éxito del receptor. Usa la fila creada y el registro del receptor como comprobante del envío.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" alt="Cuatro paneles: elegir Enviar evento de prueba para crear la muestra fija firmada, identificar el aviso de programación, abrir Envíos recientes y confirmar el resultado del receptor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: elegir Enviar evento de prueba para crear la muestra fija firmada, identificar el aviso de programación, abrir Envíos recientes y confirmar el resultado del receptor. <a class="workflow-map-full" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Integraciones → Webhooks**, elige el espacio de trabajo y localiza el punto de conexión por su URL completa. Necesitas un rol con `manage_settings`. La ruta de prueba también está disponible con el punto de conexión desactivado.
2. Prepara el receptor para recoger IDs sin datos sensibles y verificar con la clave secreta de firma actual. No registres el cuerpo completo ni la firma durante la prueba.
3. Selecciona **Enviar evento de prueba**. dosya crea un evento `file.uploaded` con `file_id: "test_file"`, `name: "test.txt"`, `size: 12`, `folder_id: null`, `version: 1`, `is_new_version: false` y `test: true`.
4. Lee **Evento de prueba enviado — Consulta el resultado en el registro de envíos de abajo.** Significa que se ha creado una fila `whd_…` y programado su primer intento. No indica que el punto de conexión haya devuelto 2xx.
5. Abre **Envíos recientes** e inspecciona la nueva fila `file.uploaded`. Contrasta `X-Dosya-Event-Id` y `X-Dosya-Delivery-Id` en el receptor. Exige **Correcto**, una respuesta 2xx y el número de intentos esperado.
6. Si está **Pendiente**, consulta **Próximo reintento** en vez de repetir pruebas. Si está **Con error**, resuelve el error de respuesta o transporte guardado. Crea después una nueva prueba controlada y verifícala de principio a fin.

Cada prueba puede seguir los seis intentos normales y cuenta para los fallos que determinan el estado del punto de conexión. dosya limita su creación a 20 solicitudes por usuario en cinco minutos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="«Envía un webhook de prueba»: página de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Envía un webhook de prueba»: página de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una muestra firmada aparece en el receptor y llega a **Correcto** en **Envíos recientes**. Sus datos del evento, con el valor fijo `test_file`, la distinguen de una subida real. Ningún secreto acaba en los registros.

**No se pudo realizar la prueba.** indica que dosya no pudo crear la solicitud de prueba. Lee el error, confirma el permiso y el estado del límite de solicitudes. No interpretes la falta de una fila como fallo del receptor.

**La fila muestra Error.** Revisa DNS, TLS, la validación de HTTPS público, las redirecciones o el tiempo de espera del receptor. Un error de transporte no tiene estado HTTP.

## Guías relacionadas

- [Crea un webhook](/developers/webhook-create)
- [Inspecciona los envíos](/developers/webhook-deliveries)
