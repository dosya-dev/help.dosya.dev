---
{
  "articleId": "hc-rclone-retry-timeout",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve reintentos y tiempos de espera de rclone",
  "summary": "Distingue fallos WebDAV de autenticación, bloqueo, límite de solicitudes y tiempo de espera en rclone. Limita reintentos y verifica antes de repetir la tarea que pudo quedar a medias.",
  "category": "integrations",
  "articleSlug": "rclone-retry-timeout",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/backup-lock.unit.test.ts y apps/help/src/content/articles/rclone-copy.md. Solo se revisaron contratos locales de errores. No se probaron reintentos ni transferencias de producción.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "reintentos y tiempo de espera rclone",
    "flujos avanzados con rclone",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ed14436df1533ad63b451387b46b1451e0defc74a8012c16b6a4a1ee3cd611b6"
}
---
Distingue primero entre los rechazos WebDAV permanentes y los errores temporales. Autenticación, ámbito, permisos, ruta y bloqueos deben corregirse. `429` y ciertos errores del servicio pueden justificar un reintento con espera y límite.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" alt="Cuatro pasos: guarda el error detallado, corrige rechazos permanentes, respeta Retry-After y comprueba el destino antes de repetir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: guarda el error detallado, corrige rechazos permanentes, respeta Retry-After y comprueba el destino antes de repetir. <a class="workflow-map-full" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Vuelve a ejecutar una vez el comando que da error con `-vv --log-file /protected/path/rclone.log`. Anota el primer estado HTTP y el mensaje sin exponer credenciales.
2. Deja de reintentar `401 Unauthorized`, `403`, `404 Resource not found` o `423 Locked`. Corrige antes clave o correo, permiso del protocolo o rol, ruta o bloqueo de dosya.
3. Para `429`, respeta `Retry-After` y confirma que no haya otra instancia del programador en marcha. Reduce `--transfers` y `--checkers` si las solicitudes paralelas causaron el límite.
4. Si se agota el tiempo de espera del transporte o hay errores temporales del servidor, elige controles finitos como `--retries 3 --low-level-retries 3 --timeout 1m`. Conserva el registro y el código de salida final.
5. Antes de repetir una escritura, lista el destino. Una sustitución WebDAV puede haber creado ya una versión del archivo aunque el cliente perdiera la respuesta.
6. Reintenta el menor subconjunto fallido. Compara nombres, tamaños y bytes representativos. No des la tarea por completada solo porque un elemento posterior se completó.

dosya devuelve `503` con `Retry-After: 5` si una modificación WebDAV agota los reintentos por repositorio ocupado. `429` puede indicar una política de solicitudes, transferencias o salida de datos. Ampliar el tiempo de espera no arregla una clave caducada, un elemento bloqueado ni una cuota diaria agotada.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referencia de «Resuelve reintentos y tiempos de espera de rclone»: página de rclone de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve reintentos y tiempos de espera de rclone»: página de rclone de dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La ejecución corregida limita los reintentos, respeta los plazos del servidor, evita un bucle paralelo sin pausas y acaba con el contenido de destino verificado. Los intentos rechazados de forma permanente no se repiten hasta corregir su causa.

Una ejecución con un código de salida distinto de cero puede dejar archivos o versiones guardados: una operación de varios archivos no es una transacción. Guarda registros y revisa el destino antes de otro intento, sobre todo tras agotar el tiempo de espera de un PUT.

## Guías relacionadas

- [Copia con rclone](/integrations/rclone)
- [Descarga con rclone](/integrations/rclone-download)
