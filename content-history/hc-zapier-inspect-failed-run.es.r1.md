---
{
  "articleId": "hc-zapier-inspect-failed-run",
  "locale": "es",
  "revision": 1,
  "title": "Revisa una ejecución fallida de Zapier",
  "summary": "Revisa una tarea fallida de Zapier, clasifica los errores de autenticación, ámbito, límite de solicitudes o datos y conserva pruebas para reintentar con seguridad.",
  "category": "integrations",
  "articleSlug": "zapier-inspect-failed-run",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/zapier/src/middleware.js, apps/zapier/src/authentication.js, apps/zapier/src/lib/files.js, apps/zapier/test/middleware.test.js. No se probó en producción «Revisa una ejecución fallida de Zapier». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "revisar ejecución fallida Zapier",
    "fiabilidad de los procesos de Zapier",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b9a59fe304bc89c0198e355cfc1c5355f8d17fad7f118058910eb03b61a73d32"
}
---
Un paso de dosya conserva el error de la API y el estado HTTP en la mayoría de fallos. La autenticación, las claves con carpeta de referencia y los límites de solicitudes generan errores distintos de Zapier. La clase de respuesta determina qué hacer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" alt="Cuatro paneles: abre el primer paso fallido de dosya, guarda pruebas sin secretos, trata un 401 como motivo para reconectar y comprueba dosya antes de repetir la ejecución." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: abre el primer paso fallido de dosya, guarda pruebas sin secretos, trata un 401 como motivo para reconectar y comprueba dosya antes de repetir la ejecución. <a class="workflow-map-full" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la ejecución fallida del Zap en el historial de Zapier y elige el primer paso fallido de dosya, no uno posterior omitido por ese fallo.
2. Anota el nombre del Zap, el ID de ejecución, la etiqueta del paso, la hora, el estado HTTP y la respuesta de dosya sin secretos. Nunca copies la clave de API `dos_…`, la cabecera Authorization, el código de acceso ni el secreto del destinatario.
3. Trata `401` como fallo de conexión. La integración pide reconectar en Zapier. Sustituye la credencial por una clave vigente de ámbito completo y sin carpeta de referencia.
4. Para `403`, lee el mensaje exacto. Una clave con carpeta de referencia muestra **Create a key with no folder anchor and full scope, then reconnect.** Una clave de lectura o subida tampoco basta para activadores por webhook.
5. Para `429`, guarda `Retry-After`. dosya genera un error de límite de solicitudes con esa espera, o de 60 segundos si no hay cabecera válida.
6. Para otros estados, corrige el error conservado de dosya o los datos asignados antes de repetir. Si se agotó el tiempo de espera, comprueba si dosya creó el resultado: algunas acciones terminan antes de que Zapier pierda la respuesta.

El middleware de credenciales solo añade la clave al origen exacto de la API de dosya y no sigue redirecciones en solicitudes autenticadas. Un fallo del proveedor de origen del archivo conserva así su propio error y no se presenta como un problema de reconexión de dosya.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referencia de «Revisa una ejecución fallida de Zapier»: página de integración de dosya con Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Revisa una ejecución fallida de Zapier»: página de integración de dosya con Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La ejecución fallida queda asociada a un paso, una clase de solicitud y pruebas sin secretos. Reconecta si falla la autenticación, respeta la espera indicada si hay límite de solicitudes, corrige los datos o los permisos y comprueba las escrituras ambiguas antes de repetir.

## Guías relacionadas

- [Conecta dosya a Zapier](/integrations/zapier)
- [Resuelve problemas de Zapier](/troubleshooting/zapier)
