---
{
  "articleId": "hc-s3-path-style-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve errores de punto de conexión y direccionamiento por ruta S3",
  "summary": "Conserva el ID del espacio de trabajo en la ruta del punto de conexión /s3, corrige los valores de host virtual y vuelve a probar de forma segura con una credencial S3 autorizada.",
  "category": "integrations",
  "articleSlug": "s3-path-style-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Resuelve errores de punto de conexión y direccionamiento por ruta S3» con la implementación publicada el 14/10/2026: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `packages/prod-smoke/src/rclone-config.ts`, `packages/prod-smoke/src/lanes/s3.ts`. La pantalla de producción sigue enrutada por `apps/web/src/router.tsx` y los controladores API correspondientes. No se describen funciones sin publicar.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "resolver direccionamiento por ruta S3",
    "operaciones de clientes compatibles con S3",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "0f5fc57a45d5cb7fdece13aacdc83a241fd2eb9fbcc8fba8587c5df5cf605164"
}
---
dosya está montado en `https://api.dosya.dev/s3`. Los clientes deben conservar el contenedor del espacio de trabajo en la ruta de la URL. El estilo de host virtual cambia el host y omite el segmento de contenedor que espera la ruta de la pasarela.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" alt="Cuatro pasos: revisa que la ruta incluya /s3 y el ID del espacio de trabajo, sin quitar ningún segmento. Sustituye el punto de conexión AWS o de la API sin ruta por https://api.dosya.dev/s3. Activa el direccionamiento por ruta y conserva el contenedor en ella. Reintenta un listado superficial y guarda el estado y código de error S3 exactos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema pasa por revisar /s3 y el ID del espacio de trabajo, sustituir el punto de conexión AWS o de la API sin ruta por https://api.dosya.dev/s3 y activar el direccionamiento por ruta conservando el contenedor en ella. Termina al reintentar un listado superficial y guardar el estado y código de error S3 exactos. <a class="workflow-map-full" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

No muestres la clave secreta S3 en capturas ni registros. Antes de cambiar ajustes de red, confirma que la clave de API principal permite el protocolo S3 y no ha caducado.

Para el adaptador S3 de rclone, la configuración publicada que funciona usa `provider = Other`, `endpoint = https://api.dosya.dev/s3`, `force_path_style = true` y `region = us-east-1`. El umbral probado para subir archivos grandes es `64Mi`.

## Pasos

1. Revisa la URL fallida y confirma que debe ser `/s3/{workspace-id}/{object-key}` en el host `api.dosya.dev`.
2. Sustituye cualquier punto de conexión AWS predeterminado o valor `https://api.dosya.dev` sin ruta por `https://api.dosya.dev/s3`.
3. Activa el direccionamiento por ruta del cliente: `forcePathStyle`, `s3ForcePathStyle` o `force_path_style`, según la herramienta.
4. Establece la región `us-east-1` y usa como contenedor el ID literal del espacio de trabajo de dosya.
5. Reintenta un `HEAD` del contenedor o un listado superficial. Si solo rclone devuelve **SignatureDoesNotMatch**, establece `sign_accept_encoding = false` para no firmar una cabecera reescrita antes de llegar al servidor.
6. Confirma que la solicitud llega al contenedor deseado. Ejecuta una operación de objeto limitada y revisa su clave de objeto exacta.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referencia de «Resuelve errores de punto de conexión y direccionamiento por ruta S3»: vista de acceso S3 compatible de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve errores de punto de conexión y direccionamiento por ruta S3»: vista de acceso S3 compatible de dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El cliente envía y firma la ruta real de la pasarela. dosya interpreta el espacio de trabajo como contenedor. La solicitud llega al enrutamiento S3, no a otra ruta de la API ni a un host virtual.

Si aún falla la autenticación, distingue **InvalidAccessKeyId** de **SignatureDoesNotMatch**. El primero exige un ID de acceso vigente. El segundo exige revisar el secreto, la ruta base, las cabeceras firmadas, el reloj y la normalización del cliente.

## Guías relacionadas

- [Conecta un cliente S3](/integrations/s3-connect)
- [Restringe permisos S3](/developers/s3-permissions)
