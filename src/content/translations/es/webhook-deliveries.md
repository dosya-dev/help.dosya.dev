---
{
  "articleId": "hc-webhook-deliveries",
  "locale": "es",
  "revision": 1,
  "title": "Inspecciona y reenvía envíos de webhooks",
  "summary": "Revisa estados, respuestas, plazos de reintento e identificadores de los envíos de webhooks. Corrige el receptor y reenvía después con seguridad.",
  "category": "developers",
  "articleSlug": "webhook-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Verificados campos de envío, etiquetas de interfaz, paginación, intervalos de reintento, tiempo de espera, captura de respuesta, reenvío, límites de solicitudes y desactivación automática en apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/retry.unit.test.ts, apps/api/src/pages/api/internal/webhooks/retry.ts. Solo evidencias locales del repositorio. No se hicieron solicitudes de producción.",
  "related": [
    "hc-webhook-events",
    "hc-webhook-signature",
    "hc-webhook-troubleshoot"
  ],
  "keywords": [
    "registro de envíos de webhooks",
    "reintentos de webhooks",
    "reenvío de webhooks",
    "estado fallido de webhook",
    "tiempo de espera de webhook"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f66ae3c7a76f1be503c95aac1d1917e0893d73dfb02ec094720be7809770a"
}
---
El registro muestra qué intentó dosya, cuándo toca reintentar y qué respondió el receptor. Distingue así problemas al generar eventos de fallos de red, firma o aplicación. Corrige el receptor antes de reenviar un evento manualmente.

## Pasos

Abre [**Integraciones → Webhooks**](https://app.dosya.dev/integrations/webhooks), activa el espacio de trabajo previsto, busca el punto de conexión y selecciona **Envíos**. **Envíos recientes** muestra diez filas por página con estas columnas:

- **Evento** es el `event_type` suscrito, como `file.uploaded`.
- **Creado** indica cuándo se añadió el registro de envío.
- **Estado** es **Pendiente**, **Correcto** o **Con error**.
- **Respuesta** muestra el estado HTTP, `Error` si hay un fallo de transporte registrado o `-` si aún no se ha guardado resultado.
- **Intentos** cuenta las solicitudes completadas, incluida la primera.
- **Próximo reintento** solo tiene valor mientras un envío fallido sigue pendiente.

Pasa el cursor por **Respuesta** para leer el error o fragmento de respuesta. dosya guarda como máximo los primeros 500 caracteres. Devuelve un cuerpo breve y neutro, como `ok`. No incluyas tokens, datos personales, trazas de errores ni datos del evento de la solicitud.

Cada solicitud saliente lleva `X-Dosya-Event-Id` y `X-Dosya-Delivery-Id`. Los intentos automáticos de un envío conservado usan los mismos IDs. **Reenviar** crea otro ID de envío y conserva el ID y los datos JSON del evento original. Elimina duplicados por ID de evento para que ambas vías sean seguras.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" alt="Mapa de diagnóstico: desde la fila de envío del webhook, repara el receptor, reenvía y verifica que no haya efectos duplicados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Parte de los IDs de evento y envío, repara el fallo registrado y comprueba que el mismo evento no puede producir una segunda acción en la aplicación. <a class="workflow-map-full" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo funcionan los reintentos automáticos

Cualquier estado HTTP de 200 a 299 es correcto. Una respuesta distinta de 2xx, error de red, URL del punto de conexión rechazada o receptor que no termine en **10 segundos** cuenta como fallo. dosya puede seguir una redirección HTTPS permitida. Una segunda sigue siendo un fallo distinto de 2xx.

Hay **seis intentos en total**. Si falla el primero inmediato, se programan otros tras **30 segundos, 2 minutos, 10 minutos, 1 hora y 6 horas**. La cola y la red pueden alargar la espera observada. Si falla el sexto, pasa a **Con error** y no tiene próximo reintento.

El punto de conexión pasa a **Desactivado** tras 15 intentos de envío fallidos consecutivos entre sus eventos. Un intento correcto reinicia ese incidente de fallos. Ante **Desactivado automáticamente tras varios fallos.**, repara primero el receptor y elige **Reactivar**. Borra el contador, pero no envía retroactivamente eventos perdidos.

## Diagnostica un intento fallido

1. Copia el ID de evento, ID de envío, tipo, respuesta HTTP y hora registrada en el registro del incidente. Excluye la firma y la clave secreta de firma.
2. Busca el ID de envío en el registro de accesos del receptor. Si no hay solicitud, suele indicar problemas de DNS, TLS, validación de dirección pública, cortafuegos o tiempo de espera.
3. Ante 4xx, revisa el análisis de firma y la ruta o middleware de autenticación. Ante 5xx, corrige el fallo de la aplicación antes de reintentar.
4. Confirma que el controlador lee el cuerpo sin modificar y valida `X-Dosya-Signature` antes de analizar el JSON.
5. Reproduce los datos del evento capturados solo en un entorno de prueba controlado, con una firma deliberadamente inválida como prueba negativa. No omitas la verificación en producción para que la fila aparezca verde.
6. Haz que el receptor guarde de forma persistente el registro de eliminación de duplicados y la tarea en cola antes de devolver 2xx.

Si no puedes abrir **Envíos**, administrar webhooks requiere pertenecer a ese espacio de trabajo y tener el permiso `manage_settings`. La API REST también exige una credencial de acceso completo. Si no, devuelve `API key scope 'full' required`.

## Reenvía tras corregir el fallo

Selecciona **Reenviar** en la fila afectada. El aviso **Reenvío en cola** significa que se creó otro registro, no que el receptor lo aceptara. Vuelve a la página 1, actualiza **Envíos recientes** y busca la nueva fila. Si tiene éxito, debe mostrar una respuesta 2xx y un intento.

La secuencia REST es:

```bash
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=25" \
  -H "Authorization: Bearer $DOSYA_API_KEY"

curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries/$DOSYA_DELIVERY_ID/redeliver" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

El punto de conexión de la lista admite `page` y limita `per_page` a **10–100**, con 25 por defecto. Si no existe el punto de conexión, devuelve `Webhook not found`. Si el envío no pertenece a él, `Delivery not found`. El reenvío manual admite **20 llamadas por usuario cada 300 segundos**. Superarlo puede devolver 429 con `Retry-After`.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuración de Zapier en dosya. No contiene el historial de envíos de los puntos de conexión de webhooks personalizados." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>El estado de los envíos de webhooks personalizados está en **Integraciones → Webhooks**, separado de la configuración de Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El nuevo envío llega a **Correcto**. El registro del receptor coincide con sus IDs de envío y evento y el estado posterior cambia una sola vez. Conserva la fila fallida original como prueba del incidente. Eliminar el webhook borra definitivamente el punto de conexión y todo su historial.

## Guías relacionadas

- [Elige los tipos de evento suscritos](/developers/webhook-events)
- [Verifica las firmas antes de procesar](/developers/webhook-signatures)
- [Resuelve fallos de envío de webhooks](/troubleshooting/webhooks)
