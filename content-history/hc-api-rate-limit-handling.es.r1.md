---
{
  "articleId": "hc-api-rate-limit-handling",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona límites de solicitudes de la API de dosya",
  "summary": "Lee cabeceras de límites de solicitudes de dosya, respeta Retry-After, añade una variación aleatoria acotada y reintenta sin crear un bucle continuo ante un 429 temporal.",
  "category": "developers",
  "articleSlug": "api-rate-limit-handling",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts y apps/cli/src/client.ts. No se hicieron pruebas de carga en producción.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "gestionar límites de solicitudes de API",
    "operaciones para desarrolladores",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe4cb1bca8462b684624914506b35e7d00ba6208b9437aff247f3da7f0daf2d3"
}
---
dosya aplica varios límites. El tráfico general autenticado y las subidas tienen 300 solicitudes por minuto y usuario. Los listados, 600 por minuto. El tráfico autenticado por IP, 600 por minuto, salvo la excepción de sincronización de escritorio. Una clave de API puede tener además su propio máximo de solicitudes por minuto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" alt="Cuatro paneles: revisa cabeceras de límites, lee Retry-After, reintenta solo operaciones seguras y limita cada una de las tres esperas a 60 segundos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo revisar cabeceras de límites, leer Retry-After, reintentar solo operaciones seguras y limitar cada una de las tres esperas a 60 segundos. <a class="workflow-map-full" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Haz que el cliente conserve el estado y las cabeceras de respuesta. Analizar solo el JSON pierde la señal de reintento.
- Decide si es seguro repetir la solicitud. Las lecturas suelen serlo. Los cambios necesitan un comprobante o contrato de idempotencia específico de la ruta.
- Mantén las solicitudes simultáneas por debajo del límite documentado. No uses reintentos para controlar el flujo.

## Pasos

1. Busca `X-RateLimit-Limit`, `X-RateLimit-Remaining` y `X-RateLimit-Reset` en cada respuesta. El limitador general también los incluye en solicitudes correctas.
2. Ante un 429, lee `Retry-After` antes de analizar el cuerpo. Un rechazo por clave puede decir `This API key has exceeded its requests-per-minute limit`. Solo se garantiza que incluya `Retry-After`.
3. Espera el plazo del servidor y añade una pequeña variación aleatoria para que los procesos paralelos no se reanuden a la vez. Acota los valores de espera mal formados o excesivos según el plazo de tu tarea.
4. Reintenta una lectura o subida idempotente tras esperar. Si un movimiento, cambio de nombre, envío a la papelera u otro cambio tiene resultado incierto, verifica el estado remoto en vez de repetirlo automáticamente.
5. Limita los reintentos. La CLI de dosya usa como máximo tres, esperas de respaldo de 1, 3 y 8 segundos y un máximo de 60 segundos para un `Retry-After` válido.
6. Registra ruta, estado, número de intento y espera sin credenciales. Reduce las solicitudes simultáneas si siguen los 429 tras una ventana completa de restablecimiento.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página para desarrolladores de dosya con accesos a API y SDK para gestionar límites de solicitudes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general para desarrolladores ofrece los accesos a API y SDK citados en «Gestiona límites de solicitudes de la API de dosya». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente espera, vuelve a funcionar al recuperarse la capacidad y se detiene al agotar sus reintentos. La automatización distingue el límite de la clave del general por usuario o IP, sin asumir que tengan cabeceras idénticas.

## Problemas

**Falta `Retry-After`.** Usa una espera exponencial prudente con variación aleatoria. Las esperas de respaldo de la CLI son 1, 3 y después 8 segundos.

**Se agotó la espera de un cambio antes de recibir su estado.** Consulta el recurso o su punto de conexión de comprobante. Repítelo solo si esa operación documenta idempotencia.

**Siguen los 429 tras el restablecimiento.** Reduce las solicitudes simultáneas y revisa el máximo de solicitudes por minuto de la clave de API. Una clave nueva no elimina la protección por usuario ni IP.

## Guías relacionadas

- [Empieza con la API REST](/developers/rest-api-quickstart)
- [Inspecciona entregas de webhooks](/developers/webhook-deliveries)
