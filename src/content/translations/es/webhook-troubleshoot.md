---
{
  "articleId": "hc-webhook-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve fallos en los envíos de webhooks de dosya",
  "summary": "Resuelve fallos de webhooks: conexión, firmas, tiempos de espera, respuestas HTTP, reintentos, desactivación automática, duplicados, reenvíos y renovación de claves secretas.",
  "category": "troubleshooting",
  "articleSlug": "webhooks",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/ssrf-guard.ts. No se contactó con ningún receptor externo. Solo pruebas del repositorio local; ninguna solicitud a producción.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "fallo de webhook de dosya",
    "X-Dosya-Signature no coincide",
    "tiempo de espera y reintento de webhook",
    "webhook desactivado automáticamente"
  ],
  "sourceRevision": 6,
  "sourceHash": "fad08d86c73b7e17f1a37397fd342cc8263f782fba0f9fedc5f79b9224d17d3f"
}
---
Usa la tabla **Envíos** del punto de conexión y el registro del receptor para el mismo envío. La tabla indica evento, creación, estado, respuesta, intentos y próximo reintento. El receptor debe registrar los ID no secretos de evento y envío. Nunca desactives la verificación en producción para diagnosticar un fallo de firma.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhooks-workflow-map-2026-10-14.webp" alt="Diagnóstico de webhooks: revisa la fila, cruza los registros del receptor por ID de envío, verifica el HMAC del cuerpo sin modificar, corrige la respuesta y reenvía una vez." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva un envío fallido mientras reparas el receptor. Reenvíalo solo cuando el receptor pueda autenticar el evento y guardarlo de forma duradera. <a class="workflow-map-full" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Integraciones → Webhooks** en el espacio de trabajo al que pertenece el punto de conexión.
2. Confirma que la tarjeta indique **Activo** e incluya el evento esperado: `file.uploaded`, `file.deleted` o `share.accessed`.
3. Despliega **Envíos**, abre la fila fallida y anota el tipo de evento, los ID de envío y evento, el estado de respuesta, los intentos, el próximo reintento, el error y un fragmento de respuesta sin datos sensibles.
4. Compara la hora del intento con los registros del receptor y del proxy o servidor perimetral. Si no llegó la solicitud, revisa la validación de URL/DNS/SSRF, la conectividad o el proxy previo. Si llegó y se rechazó, revisa la verificación o el procesamiento del receptor.

Administrar webhooks exige pertenecer al espacio de trabajo y tener **manage_settings**. Los propietarios y administradores con roles predefinidos cumplen el requisito. Si falta Webhooks o recibes 403 **You don't have permission to manage webhooks**, corrige el rol del espacio de trabajo. Renovar una clave no amplía los permisos de ese miembro.

## Localiza el fallo entre dosya y el receptor

| Síntoma | Solución |
| --- | --- |
| Crear o editar la URL devuelve **Endpoint URL not allowed: …** | Usa un receptor HTTPS público. Se rechazan localhost, redes privadas y destinos DNS/IP no permitidos al registrar y enviar. |
| El receptor no recibe POST | Revisa la URL guardada, el DNS público, TLS, la ruta del proxy, el cortafuegos y el estado **Activo**. Busca errores de validación de URL en el envío. |
| El receptor devuelve 3xx | Configura la URL HTTPS final y estable. dosya sigue como máximo una redirección permitida. La segunda se registra como fallo. |
| Se agota el tiempo de espera | Confirma tras autenticar el evento y guardarlo en una cola duradera. El receptor tiene 10 segundos. Haz el trabajo largo de forma asíncrona. |
| Respuesta 4xx/5xx | Busca `X-Dosya-Delivery-Id` en los registros. Corrige la ruta y devuelve cualquier 2xx solo tras aceptar. Todo código distinto de 2xx es un intento fallido. |
| La firma no coincide | Verifica los bytes intactos con el secreto `whsec_…` actual. No analices ni reformatees JSON antes de calcular HMAC. |
| El punto de conexión indica **Desactivado automáticamente tras varios fallos.** | Corrige y prueba el receptor. Pulsa **Reactivar**. Reactivar pone a cero los fallos consecutivos, sin reparar lo ya fallido. |
| El evento se procesa dos veces | Elimina duplicados por `id` del evento en el sobre. Los reintentos conservan ese ID. Reenviar a mano crea una fila nueva para el mismo evento, con los mismos datos del evento. |

dosya firma `timestamp + "." + raw_body` con HMAC-SHA256. La cabecera es `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`. Compara el resumen en tiempo constante y rechaza marcas de tiempo a más de 300 segundos del reloj del receptor. Registra también `X-Dosya-Event-Id`, `X-Dosya-Event-Type` y `X-Dosya-Delivery-Id`. Ninguna sustituye la verificación de la firma.

Si usaste **Renovar clave secreta**, el secreto anterior dejó de funcionar al instante. Actualiza el receptor con el valor recién revelado: no hay periodo de solapamiento. Si lo pierdes, debes renovarlo otra vez. No registres firmas ni secretos en los registros de solicitudes.

## Consulta los plazos de reintento

Cada envío tiene seis intentos en total. El primero es inmediato; tras los fallos, siguen a los 30 segundos, 2 minutos, 10 minutos, 1 hora y 6 horas. La programación y la red pueden añadir demora. Tras el sexto fallo, el envío queda fallido.

Quince intentos fallidos consecutivos entre distintos eventos desactivan el punto de conexión. Cualquier éxito pone a cero esa racha. Reactívalo solo cuando pueda superar una prueba controlada o volverá a fallar.

dosya guarda como máximo 500 caracteres del cuerpo de respuesta del receptor. Devuelve una confirmación breve y neutra. No incluyas credenciales, trazas de pila ni contenido privado en esa respuesta.

## Envía una prueba controlada

Pulsa **Enviar evento de prueba**. Crea un evento sintético `file.uploaded` con `test: true`, ID de archivo `test_file`, nombre `test.txt` y tamaño 12. Se envía aunque el punto de conexión solo esté suscrito a otro evento. El receptor debe reconocer la marca de prueba y no tratarlo como contenido real.

El aviso **Evento de prueba enviado** solo confirma que la prueba está en cola. Actualiza **Envíos**, espera a **Correcto** y verifica que el receptor guardó un único evento autenticado. Las rutas de prueba y reenvío manual permiten cada una 20 llamadas por usuario cada 300 segundos. Si recibes 429, respeta `Retry-After`.

Tras la prueba sintética, provoca un evento inocuo al que esté suscrito el punto de conexión. Confirma su espacio de trabajo y los metadatos incluidos en los datos del evento. Comprueba que el trabajo posterior ocurrió una sola vez.

## Reenvía con seguridad

Usa **Reenviar** solo tras comprobar si la solicitud original ya cambió el estado posterior. Si se agota el tiempo de espera o se pierde la respuesta, el receptor puede tener éxito aunque dosya registre un fallo. Busca primero por ID de evento, haz que el manejador sea idempotente y pon un solo reenvío en cola. **Reenvío en cola — Se ha programado un nuevo intento de envío.** no indica el resultado final. Revisa la fila nueva.

Eliminar el punto de conexión borra su historial de envíos de forma definitiva y no puede retirar los datos del evento ya recibidos. Conserva pruebas no secretas antes de borrarlo. Renovar la clave secreta también es inmediato e irreversible para la anterior.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de Zapier de dosya: diferencia la automatización de Zapier de un punto de conexión de webhook propio y su registro Deliveries." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Para un receptor HTTPS propio, usa **Integraciones → Webhooks** y su registro de envíos. La página de invitación de Zapier mostrada tiene otro flujo de conexión e historial. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un envío de prueba nuevo llega al punto de conexión HTTPS previsto, supera una vez la verificación de firma del cuerpo sin modificar y responde con éxito antes de agotar el tiempo de espera, sin duplicar efectos.

## Contacta con soporte con pruebas relacionadas

Facilita los ID del punto de conexión, evento y envío; el tipo de evento; la hora UTC/local del intento; el estado de respuesta; los intentos; el fragmento o error sin datos sensibles; el framework del receptor; y si llegó al servidor perimetral y a la app. Excluye la clave secreta de firma, la firma completa, las cabeceras de autorización, los campos privados de los datos del evento y las credenciales.

## Guías relacionadas

- [Crea un webhook](/developers/webhook-create)
- [Verifica las firmas](/developers/webhook-signatures)
- [Revisa los envíos](/developers/webhook-deliveries)
