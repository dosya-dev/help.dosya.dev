---
{
  "articleId": "hc-api-upload-idempotency",
  "locale": "es",
  "revision": 1,
  "title": "Usa claves de idempotencia para subidas por API",
  "summary": "Usa una clave de idempotencia UUID v4 para subidas en una sola operación, distingue respuestas repetidas de tareas en curso y evita reutilizar la clave para otros bytes.",
  "category": "developers",
  "articleSlug": "api-upload-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/upload/file.ts, apps/api/src/lib/upload/idempotency.ts y apps/api/src/lib/upload/idempotency.unit.test.ts. No se crearon subidas en producción.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "idempotencia de subidas por API",
    "sesiones de subida por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "dae4684e1ca9732a7e7890fdcd4af5d04df88fb91eeb2a021c10693462530d53"
}
---
La idempotencia de dosya se aplica a la ruta de subida en una sola operación `PUT /api/upload/file`. Envía un UUID v4 en `X-Dosya-Idempotency-Key`. Las sesiones multiparte tienen su propio contrato de reanudación por número de parte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" alt="Cuatro paneles: vincula una clave UUID v4, guarda el primer comprobante 201, reconoce una repetición idéntica y detente si se reutilizó la clave." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo vincular una clave UUID v4, guardar el primer comprobante 201, reconocer una repetición idéntica y detenerse si se reutilizó la clave. <a class="workflow-map-full" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Genera un UUID v4 nuevo por cada subida lógica y guárdalo con la tarea hasta verificar el resultado.
- Mantén el mismo espacio de trabajo, carpeta, nombre sin normalizar y `Content-Length` en cada reintento. Forman la huella de la solicitud.
- El cuerpo debe poder enviarse de nuevo antes de activar reintentos automáticos.

## Pasos

1. Crea un UUID v4 como `3fa85f64-5717-4562-b3fc-2c963f66afa6` y asócialo a la ruta local de origen y destino previsto.
2. Envía `PUT /api/upload/file?file_name=report.pdf&folder_id=folder_id` con el `Content-Length` exacto, el token Bearer, el cuerpo y `X-Dosya-Idempotency-Key`.
3. Ante HTTP 201, guarda el comprobante del archivo. El servidor conserva el registro de idempotencia completado 86.400 segundos. Un reintento coincidente puede recuperar la respuesta.
4. Tras un fallo de transporte de resultado incierto, repite la solicitud idéntica con la misma clave. HTTP 200 y `X-Dosya-Idempotent-Replay: true` indican que dosya devolvió el resultado anterior sin crear otro archivo.
5. Ante HTTP 409 con `Retry-After: 5`, sigue en curso otra solicitud coincidente. Espera y reintenta. Se puede asumir el control de un intento en curso abandonado tras 600 segundos.
6. Ante 409 con código `idempotency_key_reused`, detente. La clave se asoció a otro espacio de trabajo, carpeta, nombre sin normalizar o longitud declarada. Genera otra solo para una subida nueva.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página de dosya para desarrolladores con accesos a API y SDK para usar claves de idempotencia en subidas por API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general para desarrolladores ofrece los accesos a API y SDK citados en «Usa claves de idempotencia para subidas por API». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La primera subida aceptada devuelve 201. Repetir la misma solicitud devuelve el mismo resultado lógico con estado 200 y la cabecera de repetición. Una huella de la solicitud distinta se rechaza en vez de crear datos de resultado incierto.

## Problemas

**El cuerpo no se puede reenviar.** Guárdalo en un archivo temporal antes de la primera solicitud o desactiva reintentos automáticos.

**La respuesta es 409 sin código de reutilización.** Respeta `Retry-After: 5`. No crees otra clave mientras la operación original pueda completarse.

**Cambiaron los bytes del archivo, pero no su longitud.** Usa `X-Dosya-Sha256` para comprobar integridad y otra clave de idempotencia para la nueva subida lógica.

## Guías relacionadas

- [Sube mediante la API](/developers/api-upload-file)
- [Empieza con la API REST](/developers/rest-api-quickstart)
