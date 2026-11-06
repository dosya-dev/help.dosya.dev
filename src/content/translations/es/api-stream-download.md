---
{
  "articleId": "hc-api-stream-download",
  "locale": "es",
  "revision": 1,
  "title": "Guarda una descarga de la API directamente en disco",
  "summary": "Sigue la redirección de descarga de dosya sin reenviar la clave de API, escribe los bytes en disco a medida que llegan y valida el archivo guardado con sus metadatos.",
  "category": "developers",
  "articleSlug": "api-stream-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/[id]/download-url.ts, apps/api/src/pages/api/files/[id]/raw.ts y apps/api/src/lib/download-ttl.ts. No se descargó ningún archivo de producción.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "descarga de API por fragmentos",
    "lectura con la API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "95d99f815c9dac9ded90c7251be6e135ec444f65be10a3e511bcd0ce67e8d2af"
}
---
La ruta de descarga normal autoriza la solicitud y devuelve HTTP 302 a una URL firmada de almacenamiento válida durante cinco minutos. La ruta raw permanece en dosya y admite rangos de bytes. Son contratos distintos: la respuesta 302 no contiene por sí sola los bytes del archivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" alt="Cuatro paneles: registrar metadatos del archivo, obtener la URL de la respuesta 302 tras autorizar, transferir sin la credencial de dosya y verificar los bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo registrar metadatos del archivo, obtener la URL de la respuesta 302 tras autorizar, transferir sin la credencial de dosya y verificar los bytes. <a class="workflow-map-full" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Basta una clave de API con ámbito de lectura, pero el rol del espacio de trabajo debe dar acceso a la página de archivos e incluir `download_files`.
- Debes conocer el ID del archivo. Añade `version=N` para una versión anterior o `ut=token` solo si el flujo recibió un token de desbloqueo.
- Escribe en una ruta local temporal para que un corte no sustituya un archivo que ya sabes que está bien.

## Pasos

1. Obtén primero los metadatos y anota el nombre y tamaño esperados. Rechaza la tarea si la versión o el contexto de desbloqueo no son los previstos por quien hace la llamada.
2. Solicita `GET /api/files/file_id/download` sin seguir redirecciones automáticamente. Exige 302 y lee `Location`. La URL firmada de descarga suele caducar tras 300 segundos.
3. Abre `Location` en otra solicitud, sin `Authorization` ni la clave de API de dosya. Escribe cada fragmento recibido en el archivo temporal sin guardar el objeto entero en memoria.
4. También puedes llamar a `GET /api/files/file_id/download-url`. Su JSON contiene `url`, `size`, `name` y `region`. El TTL solicitado es de 300 segundos por defecto, con un máximo de 3.600.
5. Para reanudar la transferencia de bytes, usa `GET /api/files/file_id/raw` con `Range: bytes=start-`. Espera 206 y `Accept-Ranges`. Un rango fuera del objeto devuelve 416.
6. Al finalizar la transferencia, compara los bytes escritos con los metadatos o con `size` de download-url. Renombra el archivo temporal para ponerlo en su destino final solo tras validarlo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página para desarrolladores de dosya con accesos a API y SDK para descargar directamente en disco." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página para desarrolladores ofrece los accesos a API y SDK citados en «Guarda una descarga de la API directamente en disco». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente guarda el objeto completo sin exponer su credencial de API al servidor de almacenamiento. La descarga completa tiene los bytes esperados. Una solicitud raw reanudada devuelve el rango restante correcto.

## Resolución de problemas

**La primera respuesta es 302.** Indica éxito en la ruta normal. Sigue `Location` con otra solicitud sin credenciales de dosya.

**La URL firmada ha caducado.** Vuelve a autorizar y pide otra URL. No edites los parámetros de la URL.

**La solicitud raw devuelve 416.** Compara el tamaño parcial local con el remoto actual. Empieza de nuevo si el archivo parcial es mayor o pertenece a otra versión.

## Guías relacionadas

- [Lista archivos con la API](/developers/api-list-files)
- [Resuelve errores de la API](/developers/api-errors-pagination)
