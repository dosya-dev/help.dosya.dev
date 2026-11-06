---
{
  "articleId": "hc-api-upload-size-validation",
  "locale": "es",
  "revision": 1,
  "title": "Valida el tamaño de archivo durante una subida por API",
  "summary": "Controla el tamaño declarado y medido de la subida, verifica la integridad con SHA-256 y lee el tamaño final medido en bytes del comprobante del archivo guardado por dosya.",
  "category": "developers",
  "articleSlug": "api-upload-size-validation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/upload/file.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/measured-body.ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/usage/enforce.ts y apps/api/src/middleware.ts. No se crearon subidas en producción.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "validar tamaño de subida por API",
    "sesiones de subida por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "251a7cae0491712dd52977208d244bb9ebbd6fb2561d898ccd38b87d815f0c20"
}
---
dosya comprueba el tamaño declarado antes de aceptar bytes y mide el cuerpo al leerlo. Subir en una sola operación exige `Content-Length` decimal. Los archivos de más de 50 MiB deben usar sesiones de subida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" alt="Cuatro paneles: mide el origen, elige transferencia en una operación o reanudable, comprueba SHA-256 y verifica el comprobante de tamaño guardado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo medir el origen, elegir transferencia en una operación o reanudable, comprobar SHA-256 y verificar el comprobante de tamaño guardado. <a class="workflow-map-full" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Revisa `max_file_size_bytes` de la clave de API, cuota de almacenamiento y ajuste `max_file_size_gb` del espacio de trabajo. Las subidas REST no aplican un máximo de tamaño por archivo y rol.
- La clave debe acceder al espacio de trabajo elegido y el rol del miembro permitir `upload_files` y `access_upload` para esta vía REST.
- Calcula un resumen SHA-256 de 64 caracteres en minúsculas si necesitas verificar los bytes de principio a fin.
- Trata `Content-Length` como control, no como prueba de tamaño guardado. El comprobante final refleja los bytes recibidos.

## Pasos

1. Mide el origen antes de transferir. Usa una sola operación hasta 50 MiB inclusive e inicia una subida reanudable por encima.
2. Para una sola operación, envía `Content-Length` solo con dígitos. Si falta o no es válido, la API devuelve 411. Si supera 50 MiB, devuelve 413 con `Files over 50 MB use /api/upload/init and the resumable upload`.
3. Añade `X-Dosya-Sha256: digest` si está disponible. Una discrepancia devuelve 400 con `hash_mismatch` y valores esperado y recibido.
4. Envía el cuerpo y conserva estado y error JSON. Si el cuerpo medido supera el búfer permitido, puede devolver 413 con `upload_declared_size_mismatch`.
5. Interpreta literalmente los rechazos de política: `This API key does not permit files larger than N bytes (max_file_size_bytes)`, `File exceeds the X GB size limit for this workspace` o la respuesta de cuota de almacenamiento.
6. Al completarse, lee el tamaño real guardado y el ID de archivo del comprobante y obtén sus metadatos. No rechaces una subida correcta solo porque llegaron menos bytes de los declarados. Decide según el resultado medido y el resumen.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página de dosya para desarrolladores con accesos a API y SDK para validar el tamaño de archivo al subir por API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página general para desarrolladores ofrece los accesos a API y SDK citados en «Valida el tamaño de archivo durante una subida por API». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un cuerpo permitido genera un comprobante de archivo cuyo tamaño medido coincide con los metadatos. Un resumen SHA-256 opcional confirma los bytes. Los datos excesivos, no permitidos o dañados se rechazan antes de obtener un resultado fiable.

## Problemas

**El servidor devuelve 411.** Envía la longitud real de bytes en decimal. Transferir por fragmentos en una sola operación no sustituye ese requisito.

**El archivo supera 50 MiB.** Usa `/api/upload/init`, partes de 10 MiB y la ruta de finalización.

**Difieren tamaño declarado y guardado.** El comprobante es la referencia válida. Compara el resumen e investiga el origen de los datos antes de continuar.

## Guías relacionadas

- [Sube mediante la API](/developers/api-upload-file)
- [Empieza con la API REST](/developers/rest-api-quickstart)
