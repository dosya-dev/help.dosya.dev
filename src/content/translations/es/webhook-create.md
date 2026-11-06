---
{
  "articleId": "hc-webhook-create",
  "locale": "es",
  "revision": 1,
  "title": "Crea un punto de conexión de webhook",
  "summary": "Registra un punto de conexión de webhook del espacio de trabajo desde la web o por REST. Verifica eventos firmados y gestiona pruebas, reintentos, límites, renovación de claves y eliminación.",
  "category": "developers",
  "articleSlug": "webhook-create",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Evidencias: apps/web/src/pages/integrations/webhooks.tsx; apps/web/src/router.tsx; apps/api/src/pages/api/webhooks/index.ts; apps/api/src/pages/api/webhooks/index.cap.unit.test.ts; apps/api/src/pages/api/webhooks/[id]/index.ts; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/api/src/pages/api/webhooks/[id]/roll-secret.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/events.ts; apps/api/src/lib/webhooks/events.unit.test.ts; apps/api/src/lib/webhooks/guard.ts; apps/api/src/lib/webhooks/guard.unit.test.ts; apps/api/src/lib/webhooks/emit.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/deliver.unit.test.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/retry.unit.test.ts; apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/webhooks/sign.unit.test.ts; apps/api/src/lib/ssrf-guard.ts; apps/api/src/lib/upload/finalize-session.ts; src/pages/developer/api.astro; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/webhooks/emit.unit.test.ts; apps/api/src/lib/webhooks/authz.ts; apps/api/src/lib/webhooks/authz.unit.test.ts. Contratos y pruebas del repositorio verificados en local. No se usaron solicitudes ni credenciales de producción.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "crear webhook",
    "punto de conexión de webhook",
    "clave secreta de webhook",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d2863ef47edf10e8f68d198dfe07f5908d659eca9b637cdc13b7943d319fb84"
}
---
Configura un webhook de almacenamiento en la nube para recibir notificaciones JSON firmadas en tu propio receptor HTTPS público. dosya admite `file.uploaded`, `file.deleted` y `share.accessed`. Crear el punto de conexión lo activa de inmediato. Despliega antes el receptor y su almacén privado de secretos para poder depender de los eventos de producción.

## Acceso y requisitos del receptor

Elige el espacio de trabajo cuya actividad recibirá tu servidor. Administrar webhooks requiere pertenecer a él y tener **manage_settings**. Sirven los roles integrados de propietario y administrador, y un rol personalizado con ese permiso. Una credencial REST también necesita **Acceso completo**, acceso al protocolo API REST y una restricción de espacio de trabajo compatible con el punto de conexión. Una clave de solo lectura o solo subida no puede administrar webhooks.

La URL debe usar HTTPS y resolver a direcciones accesibles públicamente. Se rechazan localhost, redes privadas y direcciones no permitidas, también si cambia el DNS después de crearla. Puedes usar un túnel HTTPS público de desarrollo si su destino supera la validación. No puedes registrar `http://localhost`.

El límite de puntos de conexión es de **16 por espacio de trabajo**, incluidos los inactivos. Los usuarios del plan gratuito pueden crear **3 en total entre sus espacios de trabajo**, contados por creador. Se comprueba antes el límite del espacio de trabajo que el gratuito. Antes de eliminar uno sin uso, decide si necesitas su historial de envíos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-create-workflow-map-2026-10-14.webp" alt="Flujo para crear un punto de conexión de webhook: indica su URL y los eventos documentados. Genera un evento inocuo e inspecciona su envío." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flujo para crear un punto de conexión de webhook: indica su URL y los eventos documentados. Genera un evento inocuo e inspecciona su envío. <a class="workflow-map-full" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: créalo en la aplicación

1. Abre [**Integraciones → Webhooks**](https://app.dosya.dev/integrations/webhooks) con el espacio de trabajo previsto activo.
2. Selecciona **Nuevo punto de conexión**. En **Nuevo punto de conexión de webhook**, indica **URL del punto de conexión**.
3. En **Eventos**, elige al menos uno de **Archivo subido**, **Archivo eliminado** o **Acceso a un enlace para compartir**. Añade **Descripción** si te ayudará a identificar el receptor.
4. Selecciona **Crear punto de conexión**. Si la dirección no es HTTPS, se muestra `La URL debe ser una dirección https:// válida.` Si no eliges eventos, `Selecciona al menos un tipo de evento.`
5. En **Clave secreta de firma**, selecciona **Copiar**. Guarda el valor `whsec_` en la configuración secreta del receptor antes de cerrar el diálogo. No volverá a mostrarse.
6. La tarjeta debe mostrar **Activo** y los nombres de los eventos suscritos. Selecciona **Enviar evento de prueba** e inspecciona **Envíos** y los registros del receptor.

El botón de prueba envía un evento sintético `file.uploaded` con `data.test: true`, `file_id: "test_file"`, `name: "test.txt"` y `size: 12`. No crea un archivo real. La prueba se envía aunque el punto de conexión solo esté suscrito a otro evento. Haz que el receptor lo gestione expresamente. El aviso **Evento de prueba enviado** confirma el inicio. El envío correcto y el registro verificado del receptor confirman la recepción.

## Regístralo y pruébalo por REST

Define `DOSYA_API_KEY` en privado con una clave autorizada de acceso completo. Sustituye los ejemplos de espacio de trabajo y receptor por tus valores reales:

```bash
set -e
umask 077
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/webhooks' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "workspace_id": "REPLACE_WITH_WORKSPACE_ID",
    "url": "https://receiver.example.com/dosya",
    "events": ["file.uploaded"],
    "description": "File processing receiver"
  }' -o webhook-created.json
```

`receiver.example.com` es un marcador de ejemplo que no funciona. La respuesta **201** contiene `ok: true` y `webhook`, con `id`, `workspace_id`, `url`, `events`, `description`, `active: 1`, `source`, `secret` y `created_at`. Copia `webhook.secret` en la configuración privada del receptor, nunca en el campo de clave de API. La clave secreta de firma de webhook verifica eventos salientes. No es un token de autenticación REST.

Lee `webhook.id` y envía la prueba después de guardar la clave secreta:

```bash
DOSYA_WEBHOOK_ID=$(python3 -c 'import json; print(json.load(open("webhook-created.json"))["webhook"]["id"])')
curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/test" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=10" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

La respuesta de prueba devuelve `delivery_id`. El envío puede seguir ejecutándose cuando llegue la respuesta. La lista muestra estado, intentos, código de respuesta y errores registrados. Elimina `webhook-created.json` tras guardar la clave secreta mostrada una vez. `GET /api/webhooks?workspace_id=…` lista puntos de conexión sin revelar sus claves secretas.

## Verifica cada solicitud recibida

El receptor recibe un HTTP **POST** con `Content-Type: application/json`, `User-Agent: dosya-webhooks/1` y estas cabeceras:

- `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`
- `X-Dosya-Event-Id`: ID estable del evento
- `X-Dosya-Event-Type`: nombre del evento
- `X-Dosya-Delivery-Id`: ID del registro de envío

La estructura JSON tiene `id`, `type`, `created` en segundos Unix, `workspace_id` y `data`. Un evento de subida incluye `file_id`, `name`, `size` en bytes, `folder_id`, `version` y `is_new_version`. Es un aviso para el receptor. No incluye los bytes del archivo ni concede permiso para descargarlo.

Verifica HMAC-SHA256 de `timestamp + "." + raw_body` con la clave secreta de firma. Conserva los bytes originales antes de analizar el JSON: serializarlo de nuevo puede cambiar la firma. Compara en tiempo constante y rechaza marcas de tiempo que difieran en más de **300 segundos** de tu reloj. Esta función de Node.js solo usa el módulo crypto integrado:

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

// rawBody must be a Buffer of the untouched HTTP request body.
export function verified(rawBody, signature, secret, now = Math.floor(Date.now() / 1000)) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signature ?? '');
  if (!match || Math.abs(now - Number(match[1])) > 300) return false;
  const expected = createHmac('sha256', secret)
    .update(match[1] + '.').update(rawBody).digest();
  const received = Buffer.from(match[2], 'hex');
  return received.length === expected.length && timingSafeEqual(expected, received);
}
```

Analiza y pon en cola el evento solo tras verificarlo. Guarda de forma persistente un registro de eliminación de duplicados identificado por `id` de la estructura antes de aplicar efectos en tu aplicación. Los reintentos conservan la identidad de evento y envío. El reenvío manual usa otro ID de envío, pero conserva el ID y los datos del evento. Responder con 2xx antes de guardarlo de forma persistente puede confirmar un trabajo que después se pierde.

## Plazos de envío y recuperación

Cualquier respuesta **2xx** marca el envío como correcto. El receptor tiene un **tiempo de espera de 10 segundos**. Confirma pronto la recepción y deja el procesamiento largo en una cola persistente. Cuentan como fallos las respuestas distintas de 2xx, esperas agotadas y fallos de validación de URL. Se puede seguir una redirección permitida; una segunda falla. Una URL directa y estable facilita el diagnóstico.

Hay **6 intentos en total**, no seis reintentos tras el primero. El inicial es inmediato. Tras cada fallo, las esperas son **30 segundos, 2 minutos, 10 minutos, 1 hora y 6 horas**, contadas desde el fallo anterior. La programación y la red pueden añadir retrasos. No son plazos de entrega garantizados.

El punto de conexión se desactiva tras **15 intentos fallidos consecutivos entre todos sus eventos**. Un intento correcto reinicia esa cuenta. Repara el receptor, inspecciona **Envíos** y usa **Reactivar** en la tarjeta desactivada. Reactivarlo borra el contador de fallos. No reactives un receptor que sigue averiado.

Para un envío conservado, usa **Reenviar** en su registro desplegado o `POST /api/webhooks/{id}/deliveries/{delivery_id}/redeliver`. Crea otro registro y conserva el ID y los datos del evento original. Mantén la eliminación de duplicados para no repetir una tarea, factura o acción externa. Prueba y reenvío admiten cada uno **20 llamadas por usuario cada 300 segundos**. Respeta `Retry-After` de una respuesta **429**.

## Errores de configuración y cambios irreversibles

| Fallo | Solución |
| --- | --- |
| **400**, `Endpoint URL not allowed: …` | Corrige HTTPS, DNS o el problema de validación indicado. La URL se comprueba al registrar y enviar. |
| **400**, `events must be a non-empty array` | Envía al menos un evento admitido. |
| **400**, `unknown event type: …` | Usa `file.uploaded`, `file.deleted` o `share.accessed` exactamente. |
| **403**, `API key scope 'full' required` | Usa una credencial autorizada de acceso completo. Cambiar solo el rol no amplía una clave restringida. |
| **403**, `You don't have permission to manage webhooks` | Pide **manage_settings** al administrador del espacio de trabajo. |
| **400**, `Webhook endpoint limit reached (16 per workspace). Delete an unused endpoint first.` | Revisa los puntos de conexión del espacio de trabajo, incluidos los desactivados. |
| **403**, `The free plan allows 3 webhook endpoints in total. Delete one or upgrade for more.` | Revisa los que creaste entre todos tus espacios de trabajo. |
| **404**, `Webhook not found` o `Delivery not found` | Confirma los IDs y su asociación al punto de conexión antes de reintentar. |

**Renovar clave secreta** genera una clave secreta de firma nueva y la anterior deja de funcionar de inmediato, sin periodo de gracia. Prepara el receptor para aceptar pronto el nuevo valor, guárdalo al mostrarse y quita el anterior. Por REST, `POST /api/webhooks/{id}/roll-secret` devuelve `secret` una sola vez y admite **10 renovaciones por usuario y hora**. Si pierdes el valor mostrado, debes renovar otra vez.

**Editar** permite cambiar URL, eventos, descripción y estado activo. **Eliminar** pide confirmación y borra definitivamente el punto de conexión **y su historial de envíos**. No puedes deshacerlo. Dejará de recibir envíos futuros, pero no se pueden retirar eventos o datos ya recibidos por otro servidor.

El registro puede guardar hasta **500 caracteres** de respuesta del receptor. Devuelve una confirmación breve y neutra, sin credenciales ni datos confidenciales. Registra IDs de evento y envío y errores sin datos sensibles. No registres secretos, firmas ni los datos sensibles completos del evento. Tras la prueba sintética, genera un evento real inocuo suscrito y verifica que se acepta una vez antes de activar acciones de producción.

## Resultado esperado

El punto de conexión está **Activo** en el espacio de trabajo elegido. El receptor verifica la firma y guarda de forma persistente un registro del evento. **Envíos** muestra éxito para la prueba sintética y el evento suscrito inocuo. El receptor guarda la clave secreta en privado. Las listas de puntos de conexión no la revelan.

## Guías relacionadas

- [Configura la autenticación REST](/developers/rest-api-quickstart)
- [Crea o revoca una clave de API de integración](/developers/api-key)
