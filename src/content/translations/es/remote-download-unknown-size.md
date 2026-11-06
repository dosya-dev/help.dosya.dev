---
{
  "articleId": "hc-remote-download-unknown-size",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve una descarga remota de tamaño desconocido",
  "summary": "Elige un origen con un Content-Length positivo o un total Content-Range positivo, o descarga en tu dispositivo si dosya no puede reservar una cantidad de bytes desconocida.",
  "category": "integrations",
  "articleSlug": "remote-download-unknown-size",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Resuelve una descarga remota de tamaño desconocido» frente a la implementación publicada el 14/10/2026: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/types.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores API correspondientes. No se describen funciones sin publicar.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "descarga remota de tamaño desconocido",
    "detalles de errores de descarga remota",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "20a21c43d191fdb75d3431cf213eb070d545124c0008f7991d469fbceb987628"
}
---
dosya necesita el total de bytes antes de elegir una estrategia de transferencia y comprobar la cuota. La comprobación solicita `bytes=0-0`. Una respuesta `206` debe incluir un total numérico en `Content-Range`; sin rangos necesita un `Content-Length` numérico.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" alt="Cuatro pasos para resolver una descarga remota de tamaño desconocido: revisa estado y cabeceras tras las redirecciones. Un 206 requiere un total Content-Range positivo; un asterisco indica tamaño desconocido. Un 200 requiere Content-Length positivo; cero o ausencia se rechazan. Envía una vez y comprueba un total real de bytes en la fila Queued." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa de esta descarga remota va de «Revisa estado y cabeceras tras las redirecciones» a «Un 206 requiere un total Content-Range positivo; un asterisco indica tamaño desconocido» y «Un 200 requiere Content-Length positivo; cero o ausencia se rechazan». Termina en «Envía una vez y comprueba un total real de bytes en la fila Queued». <a class="workflow-map-full" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

El aviso inicial dice **The server didn’t report a file size, so this link can’t be fetched**. La comprobación falla antes de insertar el trabajo: no hay fila fallida y el intento no cuenta para el límite diario de trabajos.

Se rechazan totales cero, negativos, ausentes, mal formados o no seguros en JavaScript. `Transfer-Encoding: chunked` por sí solo no aporta el tamaño que dosya necesita reservar.

## Pasos

1. Prueba el enlace HTTPS directo fuera de la sesión del navegador e identifica la respuesta final tras las redirecciones.
2. Revisa la respuesta a la comprobación por rangos: acepta `206` solo si `Content-Range` termina en un total positivo como `/1048576`.
3. Si el servidor responde `200`, exige un `Content-Length` decimal positivo. Un tamaño estimado en la página no cuenta.
4. Genera otra exportación o punto de conexión de descarga del proveedor que indique una de esas cabeceras exactas y devuelva bytes de archivo, no HTML.
5. Pega la nueva URL en **Descarga remota**, elige la carpeta de destino y pulsa **Obtener archivo** una vez.
6. Confirma **Descarga iniciada** y comprueba que la fila Queued muestra un total real en vez de `-` antes de contar con la transferencia.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referencia de «Resuelve una descarga remota de tamaño desconocido»: página general de descargas remotas de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve una descarga remota de tamaño desconocido»: página general de descargas remotas de dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La comprobación devuelve un tamaño positivo conocido, dosya comprueba la política y la cuota y crea un trabajo en cola. Con rangos y un ETag fuerte admite hasta 1 TB. La alternativa por flujo está limitada a 10 GiB.

Si el origen no puede indicar una longitud estable, descarga el archivo en tu dispositivo y súbelo a dosya de forma normal. La API de descarga remota publicada no admite flujos de longitud desconocida.

## Guías relacionadas

- [Resuelve problemas de descargas remotas](/integrations/remote-download-errors)
- [Inicia una descarga remota](/integrations/remote-download-start)
