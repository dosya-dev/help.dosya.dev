---
{
  "articleId": "hc-api-errors-pagination",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona errores y paginación de la API REST",
  "summary": "Procesa páginas numéricas sin omitir archivos, clasifica fallos de la API de dosya por estado y cuerpo y reintenta solo operaciones que se puedan repetir con seguridad.",
  "category": "developers",
  "articleSlug": "api-errors-pagination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/paging.ts y src/pages/developer/api.astro. Estado en producción: aún no se ha comparado el flujo reescrito de errores y paginación con respuestas reales.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "errores y paginación de API",
    "flujos de archivos por API REST",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "1fb18880cb47b46482b7657bc5d8b4260b6a916e90af7443f899ea4d2edab84b"
}
---
Un cliente fiable distingue el estado de paginación, fallos de autenticación, rechazos de autorización, conflictos y límites temporales. dosya no usa un token de continuación para listar archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" alt="Cuatro paneles: solicita la página 1, avanza según total_pages, clasifica errores con cabeceras y coteja IDs de archivo únicos tras reintentos seguros." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: solicita la página 1, avanza según total_pages, clasifica errores con cabeceras y coteja IDs de archivo únicos tras reintentos seguros. <a class="workflow-map-full" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Modelo de respuesta

El JSON correcto suele incluir `ok:true`. Los fallos suelen usar `{ "ok":false, "error":"…" }`. Errores estructurados como `folder_locked` pueden añadir campos. Conserva el estado HTTP y el cuerpo de error completo en registros sin datos sensibles.

`GET /api/files` usa `page` y `per_page`. El objeto `pagination` de la respuesta contiene `page`, `per_page`, `total_files` y `total_pages`.

## Pasos

1. Solicita la página 1 con espacio de trabajo, carpeta, filtro, orden y `per_page` fijos. Mantén esos parámetros de consulta durante toda la ejecución.
2. Procesa cada archivo por `id`, guarda el número de página actual y lee `pagination.total_pages` de esa misma respuesta.
3. Incrementa `page` hasta que la página procesada coincida con `total_pages`. No busques campos de cursor de paginación, continuación ni `next_page`.
4. Ante una respuesta fallida, registra estado, `error`, `Retry-After` y cabeceras de límite de solicitudes sin guardar el token Bearer.
5. Reintenta respuestas 429 y 503 recuperables tras `Retry-After`. Repite solicitudes GET y HEAD, o partes multiparte que admitan reintentos documentados. Antes de repetir un cambio, inspecciona el estado.
6. Coteja los IDs de archivo procesados al acabar y deja visibles los fallos pendientes en vez de marcar toda la página como completada.

## Reglas de estado y espera

Un 401 `Invalid or expired API key` exige revisar credencial o caducidad. Un fallo temporal de consulta de autenticación devuelve 503 `Service temporarily unavailable` con `Retry-After: 5`. Un 403 puede deberse a ámbito, protocolo, espacio de trabajo fijado, rol, bloqueo u otra regla de acceso. Un 404 puede ocultar deliberadamente un recurso oculto o restringido. Un 409 indica un conflicto de estado. El cuerpo de un 429 dice `Too many requests`.

La mayoría de respuestas API incluyen `X-RateLimit-Limit`, `X-RateLimit-Remaining` y `X-RateLimit-Reset`. Las consultas periódicas autenticadas de archivos tienen un límite de 600 por minuto y usuario y pasan también por el de 600 cada 60 segundos por IP. El tráfico REST general y el inicio de subidas usan 300 por minuto y usuario. Un límite menor del plan o la clave puede aplicarse antes.

La paginación de archivos usa desplazamientos. Insertar o eliminar durante el recorrido puede desplazar páginas posteriores. Pausa los cambios simultáneos para una exportación estable y elimina duplicados por ID si no es posible.

## Resultado esperado

Cada página numérica se procesa como máximo una vez por ejecución y se coteja cada ID de archivo. Los reintentos esperan el plazo indicado por el servidor y los rechazos permanentes conservan datos para resolverlos.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Referencia sobre errores y paginación de API REST: selector de permisos de claves de API de dosya con el acceso concedido a una integración." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Referencia sobre errores y paginación de API REST: selector de permisos de claves de API de dosya con el acceso concedido a una integración. <a href="/screenshots/api-key-permission-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Empieza con la API REST](/developers/rest-api-quickstart)
- [Ámbitos de claves de API](/developers/api-key-scopes)
