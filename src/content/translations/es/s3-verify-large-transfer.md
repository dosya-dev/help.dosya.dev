---
{
  "articleId": "hc-s3-verify-large-transfer",
  "locale": "es",
  "revision": 1,
  "title": "Verifica una transferencia S3 grande con seguridad",
  "summary": "Usa una subida multiparte para un objeto grande, respeta los límites de partes y credenciales, completa o aborta la subida y verifica el tamaño guardado y el ETag.",
  "category": "integrations",
  "articleSlug": "s3-verify-large-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Verifica una transferencia S3 grande con seguridad» frente a la implementación publicada el 14/10/2026: `apps/api/src/lib/s3/operations/create-multipart.ts`, `apps/api/src/lib/s3/operations/upload-part.ts`, `apps/api/src/lib/s3/operations/complete-multipart.ts`, `packages/prod-smoke/src/rclone-config.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores API correspondientes. No se describen funciones sin publicar. Se comprobó solo la corrección de la unidad del umbral el 22/10/2026 frente a apps/api/src/lib/s3/operations/upload-part.ts: MAX_BUFFERED_PART_BYTES es 50 * 1024 * 1024 bytes, por lo que el umbral de almacenamiento en búfer es 50 MiB. La fecha de revisión completa y las capturas conservan su alcance original. No se ejecutó una transferencia remota.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "verificar transferencia S3 grande",
    "fiabilidad de conexión compatible con S3",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "663890d6711cc8e34f60ab9dc88369275ba9f5ed16db97a3a78a3fd465722d8c"
}
---
Usa una subida multiparte para objetos S3 grandes. La configuración de rclone probada para dosya usa el umbral `64Mi`. La pasarela admite números de parte de 1 a 10.000 y limita cada parte a 5 GiB.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" alt="Cuatro pasos para verificar una transferencia S3 grande: fija el umbral multiparte en 64Mi en el perfil rclone para forzar la ruta probada. Numera partes de 1 a 10.000, cada una de hasta 5 GiB. Completa solo con todos los ETags de partes; si no, aborta la subida. Haz HEAD del objeto completado y compara longitud, total de bytes del origen y ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa de verificación S3 va de «Fija el umbral multiparte en 64Mi en el perfil rclone para forzar la ruta probada» a «Numera partes de 1 a 10.000, cada una de hasta 5 GiB» y «Completa solo con todos los ETags de partes; si no, aborta la subida». Acaba en «Haz HEAD del objeto completado y compara longitud, total de bytes del origen y ETag». <a class="workflow-map-full" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Anota el tamaño del origen en bytes, el contenedor, la clave de destino y los ajustes multiparte del cliente. Conserva suficiente almacenamiento disponible hasta completar. Los límites de tamaño de archivo de credencial y rol se evalúan cuando la pasarela conoce el total multiparte.

Las partes de hasta 50 MiB se guardan en búfer y su escritura en almacenamiento se reintenta. Las mayores van por flujo directo y no pueden repetir el cuerpo consumido dentro de la misma petición. El cliente debe reintentar el número de parte fallido. Aborta expresamente una subida multiparte sin completar para liberar las partes guardadas y el espacio que ocupa entre las subidas simultáneas.

## Pasos

1. Fija el umbral multiparte por debajo del máximo de transporte de una sola petición. En rclone, usa el valor publicado `upload_cutoff = 64Mi`.
2. Inicia la subida al contenedor exacto del espacio de trabajo y la clave relativa a la carpeta de referencia. Anota el ID de subida recibido sin revelar credenciales.
3. Comprueba las respuestas correctas de partes y sus ETags. Usa números de 1 a 10.000 y tamaños declarados de hasta 5 GiB por parte.
4. Si falla una parte, reintenta ese mismo número. Si abandonas la transferencia, envía AbortMultipartUpload para no dejarla incompleta.
5. Completa la subida y exige una respuesta correcta de CompleteMultipartUpload. Se vuelven a comprobar ámbito, rol, cuota, bloqueo de copia de seguridad y límites de tamaño total.
6. Usa `HEAD` para comparar `Content-Length` guardado con los bytes del origen. Anota el ETag multiparte y descarga o comprueba muestras del contenido si necesitas una verificación más sólida.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referencia de «Verifica una transferencia S3 grande»: página general de acceso compatible con S3 de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Verifica una transferencia S3 grande»: página general de acceso compatible con S3 de dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Aparece un archivo completo de dosya en la clave solicitada con el total de bytes del origen. El ETag multiparte es un comprobante de ensamblaje con el formato esperado, no una suma de comprobación MD5 del archivo entero.

Si completar devuelve **QuotaExceeded**, **EntityTooLarge**, un rechazo por bloqueo o **NoSuchUpload**, no des por hecho que llegó el archivo. Resuelve la causa, aborta toda subida aún activa e inicia otra sesión multiparte. La finalización actual aplica límites de tamaño de credencial y rol y la cuota. No aplica el ajuste `max_file_size_gb` del espacio de trabajo.

## Guías relacionadas

- [Conecta herramientas compatibles con S3](/integrations/s3-connect)
- [Resuelve problemas de acceso S3](/troubleshooting/s3)
