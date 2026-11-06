---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los límites de solicitud antes de subir archivos",
  "summary": "Revisa extensiones aceptadas, tamaño por archivo y plazas disponibles antes de subir. Interpreta los rechazos de cuota o de subidas simultáneas.",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 14/10/2026; no se verificó el despliegue en producción. Referencias: src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/lib/upload-request/guard.ts. Corrección puntual de subida automática revisada el 22/10/2026 con src/pages/upload-request/[token].astro (addFiles, start, render, cancelación y comprobantes), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts y pruebas públicas específicas. Los archivos añadidos que se aceptan empiezan a subirse automáticamente; las filas activas muestran porcentaje/bytes. Cancelar quita filas activas y Cancel all descarta las pendientes. Se inspeccionaron capturas y mapas históricos de preparación; se quitaron referencias obsoletas y las imágenes conservadas describen solo el estado coincidente inspeccionado. No cambia lastReviewed del artículo completo. Sin solicitudes ni subidas en producción.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "revisar límites para subir a solicitud",
    "proceso de remitente de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "bbe21bde82501115a33dda18fde9a7726886a2e7cdd29508dd41c858f435777a"
}
---
La página solo lista límites del propietario. Revisa **Accepts**, **Per file** y **Slots** antes de elegir archivos. El almacenamiento del espacio de trabajo aún puede rechazar una selección válida.

## Pasos

1. Abre la URL completa. Si indica **This request has expired**, **This request was closed** o **No request at this link**, pide al remitente un enlace actual antes de elegir archivos.
2. Lee las condiciones. **Accepts** lista extensiones permitidas; **Per file**, el máximo de cada archivo; **Slots**, cuántos quedan respecto al máximo de la solicitud.
3. Compara extensiones sin distinguir mayúsculas y con el punto inicial. Sin extensión se rechazan si hay restricciones de tipo. Un archivo de cero bytes siempre se rechaza.
4. Compara el tamaño real de cada archivo con **Per file**. No sumes varios pequeños contra ese valor. Los archivos de más de 50 MiB usan subida multiparte reanudable en partes de 10 MiB, con el mismo máximo por archivo.
5. No superes las plazas disponibles mostradas. Añadir elementos aceptados los cuenta al instante contra el margen provisional local e inicia la subida automáticamente. Otro remitente simultáneo puede ocupar la última plaza del servidor antes de reservarse tu transferencia.
6. Añade solo lo que quieras enviar y vigila cada fila. No hay botón Upload aparte. Las filas rechazadas explican por qué. La cuota de almacenamiento del servidor, un destino recién bloqueado o **This request has reached its file limit.** pueden detener un archivo válido.

## Resultado esperado

Solo entran en la cola de subida archivos que cumplen las condiciones de extensión, tamaño y plazas mostradas. Los rechazos posteriores del servidor quedan visibles en sus filas fallidas.

**La página no revela el almacenamiento restante del espacio de trabajo del propietario. No hay cifra de cuota que puedas comprobar como remitente.**
**Una solicitud puede cerrarse entre tu comprobación y la recepción en el servidor, que vuelve a revisar todos los controles.**

## Guías relacionadas

- [Subir archivos a una solicitud](/sharing/request-upload)
- [Resuelve problemas de solicitud](/sharing/troubleshoot-file-request)
