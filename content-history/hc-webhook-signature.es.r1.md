---
{
  "articleId": "hc-webhook-signature",
  "locale": "es",
  "revision": 1,
  "title": "Verifica las firmas de webhooks de dosya",
  "summary": "Valida la marca de tiempo y el HMAC de X-Dosya-Signature con el cuerpo original. Rechaza solicitudes repetidas y renueva con seguridad las claves secretas expuestas.",
  "category": "developers",
  "articleSlug": "webhook-signatures",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Verificados formato de cabecera, entrada HMAC, salida SHA-256, clave secreta mostrada una vez, envío del cuerpo original y comportamiento de renovación en apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/sign.unit.test.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/web/src/pages/integrations/webhooks.tsx, src/pages/developer/api.astro. Solo evidencias locales del repositorio. No se hicieron solicitudes de producción.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-rotate-secret"
  ],
  "keywords": [
    "cabecera X-Dosya-Signature",
    "verificar firma de webhook",
    "HMAC SHA-256 de webhooks",
    "clave secreta de firma de webhook",
    "protección contra repetición de webhooks"
  ],
  "sourceRevision": 6,
  "sourceHash": "73f675fbfa64921b430d255d21d6048cfc37a6923c05ceed3a66800914b93c46"
}
---
Verifica cada webhook antes de analizar el JSON o iniciar trabajo. dosya firma el cuerpo exacto con la clave secreta `whsec_` del punto de conexión y envía el resultado en `X-Dosya-Signature`. Una firma válida demuestra que se posee esa clave. No sustituye las comprobaciones de autorización que necesite la tarea posterior.

## Contrato de firma

La cabecera tiene este formato exacto:

```text
t=UNIX_SECONDS,v1=64_LOWERCASE_HEX_CHARACTERS
```

Calcula `HMAC-SHA256(secret, timestamp + "." + raw_body)` y compara el resumen de 32 bytes con `v1` en tiempo constante. `raw_body` son los bytes HTTP sin modificar. Analizar y serializar de nuevo el JSON, cambiar espacios, normalizar Unicode o convertir saltos de línea genera otro resumen.

Usa `t` para evitar repeticiones. La referencia de API de dosya recomienda rechazar una firma cuya marca de tiempo difiera en más de **300 segundos** de la hora actual del receptor. Sincroniza sus relojes y comprueba la marca de tiempo antes de poner el evento en cola. Tu receptor aplica la comprobación de cinco minutos. dosya no sabe si la has aplicado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" alt="Verificación: conserva los bytes del webhook de dosya, comprueba su marca de tiempo, calcula HMAC-SHA256 y solo entonces analiza el evento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva primero los bytes, rechaza marcas de tiempo antiguas, compara resúmenes de longitud fija y analiza el JSON solo tras autenticar. <a class="workflow-map-full" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Configura la ruta para obtener un `Buffer` con el cuerpo original. El middleware JSON suele consumirlo o transformarlo. Aplica el tratamiento del cuerpo original a esta ruta antes del analizador JSON global.

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyDosya(rawBody, signatureHeader, secret, nowSeconds) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signatureHeader ?? '');
  if (!match) return { ok: false, reason: 'malformed signature' };

  const timestamp = Number(match[1]);
  const now = nowSeconds ?? Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > 300) {
    return { ok: false, reason: 'stale timestamp' };
  }

  const expected = createHmac('sha256', secret)
    .update(match[1] + '.')
    .update(rawBody)
    .digest();
  const received = Buffer.from(match[2], 'hex');
  const valid = received.length === expected.length && timingSafeEqual(received, expected);
  return valid ? { ok: true, timestamp } : { ok: false, reason: 'signature mismatch' };
}
```

Pasa un `Buffer`, no un objeto ya analizado, como `rawBody`. Tras devolver `ok: true`, analiza el JSON y exige `id`, `type`, `created`, `workspace_id` y `data` en el nivel superior. Guarda el ID de evento en un registro que impida duplicarlo. Devuelve 2xx tras esa aceptación persistente. dosya reintenta respuestas distintas de 2xx y tiempos de espera agotados. Aunque autentique bien, el receptor puede recibir el mismo evento otra vez.

## Prueba los casos válidos e inválidos

1. Abre [**Integraciones → Webhooks**](https://app.dosya.dev/integrations/webhooks) para un punto de conexión controlado y selecciona **Enviar evento de prueba**.
2. Confirma que el receptor acepta la solicitud firmada y registra `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, tipo de evento y marca de tiempo. No registres la firma ni la clave secreta.
3. En local, cambia un byte del cuerpo capturado y conserva la cabecera. La verificación debe fallar antes de procesar el JSON.
4. Prueba otra clave secreta, una cabecera ausente, hexadecimal incorrecto y una marca de tiempo 301 segundos fuera de la ventana permitida. Ninguno debe poner trabajo en cola.
5. Reenvía el evento válido y demuestra que la restricción de ID único impide duplicar una acción posterior.

La etiqueta **Correcto** significa que tu punto de conexión devolvió 2xx. No prueba que haya verificado la firma. La prueba del receptor con casos válidos e inválidos es la evidencia decisiva.

## Diagnostica firmas que no coinciden

| Síntoma | Solución |
| --- | --- |
| Todos los envíos fallan tras desplegar | Haz que la ruta reciba bytes antes del middleware JSON o de formularios y use la clave secreta de este punto de conexión exacto. |
| Solo fallan datos no ASCII o con formato | Quita la decodificación de texto y la serialización del cálculo HMAC. Calcula el hash de los bytes recibidos. |
| Se marca tráfico válido como antiguo | Sincroniza el reloj y compara segundos Unix, no milisegundos. |
| Las solicitudes capturadas antiguas siguen pasando | Añade la ventana de 300 segundos y guarda IDs de evento de forma persistente. |
| Los fallos empezaron tras **Renovar clave secreta** | Instala la clave secreta recién mostrada. La anterior deja de validar nuevos envíos de inmediato. |

La clave secreta aparece en **Clave secreta de firma** solo al crear o renovar. Si la pierdes, necesitas **Renovar clave secreta**. La anterior deja de funcionar sin periodo de solapamiento. La ruta de renovación admite 10 llamadas por usuario y hora y devuelve el valor nuevo una vez. Si llega al repositorio, registros, capturas o chat, renuévala. No basta con borrar la copia expuesta.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de Zapier de dosya, separada de la clave secreta de firma de un punto de conexión de webhook personalizado." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>La clave secreta del punto de conexión personalizado se muestra desde **Integraciones → Webhooks**. Una clave de API de Zapier es otra credencial. No la uses para verificar HMAC. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Se acepta una solicitud actual, sin modificar y firmada con la clave secreta guardada. Se rechazan antes de cambiar el estado las solicitudes con firma ausente o mal formada, caducadas, alteradas o mal firmadas. Se confirma un evento válido repetido sin repetir su efecto en la aplicación.

## Guías relacionadas

- [Crea y prueba el punto de conexión](/developers/webhook-create)
- [Inspecciona estados y reintentos de envío](/developers/webhook-deliveries)
- [Renueva una clave secreta de firma](/developers/webhook-rotate-secret)
