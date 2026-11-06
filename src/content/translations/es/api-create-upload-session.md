---
{
  "articleId": "hc-api-create-upload-session",
  "locale": "es",
  "revision": 1,
  "title": "Crea una sesión de subida por API REST",
  "summary": "Inicia una subida por API REST con destino, tamaño, ámbito y ajustes multiparte correctos. Inspecciona la sesión devuelta antes de enviar bytes.",
  "category": "developers",
  "articleSlug": "api-create-upload-session",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/upload-page-gate.unit.test.ts y src/pages/developer/api.astro. Estado en producción: las nuevas instrucciones de sesión siguen pendientes de verificación en producción.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "crear sesión de subida por API",
    "sesiones de subida por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "662e0cbf577067cdc7342d42f72b5aef84fe68a81b7205fd9005e8666a93e3c7"
}
---
Crea una sesión de subida solo tras conocer los límites del destino y la credencial. La URL base REST es `https://api.dosya.dev/api`. Las solicitudes se autentican con `Authorization: Bearer dos_…`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" alt="Cuatro paneles: elige espacio de trabajo y carpeta, envía campos de inicio de subida, revisa la sesión 201 y elige un PUT o transferencia multiparte de 10 MiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: elige espacio de trabajo y carpeta, envía campos de inicio de subida, revisa la sesión 201 y elige un PUT o transferencia multiparte de 10 MiB. <a class="workflow-map-full" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos

Usa una clave **Solo subidas** o **Acceso completo** que permita **API REST**. Fijarla a un espacio de trabajo es compatible con REST. Una carpeta de referencia no lo es. Las claves ancladas se rechazan antes de ejecutar la ruta de subida.

Una subida REST normal exige `upload_files` y `access_upload` en el rol actual del espacio de trabajo. Solo la pasarela SFTP evita el control de página de subida, pues su permiso `access_sftp` regula esa vía. dosya puede devolver `You don't have upload permission in this workspace` o `You don't have access to the upload page` si falla cualquiera de los dos controles de rol REST.

## Pasos

1. Elige el espacio de trabajo de destino. Si el archivo va dentro de una carpeta, anota su ID `fld_…`.
2. Envía `POST /api/upload/init` con JSON que contenga `workspace_id`, `file_name` y el valor en bytes `file_size`. Añade `folder_id` solo para un destino fuera de la raíz.
3. Añade `mime_type` si lo conoces. Por defecto es `application/octet-stream`. `file_id` y `expected_version` sirven para sustituir una versión deliberadamente. `force_multipart` debe ser booleano.
4. Comprueba que la respuesta 201 tenga el mismo espacio de trabajo, nombre normalizado, tamaño declarado, tipo MIME, extensión, región y un nuevo `session_id`.
5. Lee `resumable`: `null` indica enviar un PUT a `upload_url`. Si es un objeto, usa sus valores `part_upload_url`, `complete_url` y `status_url`.
6. Guarda los datos de sesión junto al estado local de transferencia. Empieza a enviar bytes solo si destino y modo devueltos coinciden con la subida prevista.

## Reglas y límites de solicitud

El nombre de archivo se normaliza antes de validar y admite un máximo de 255 caracteres. Envía un `file_size` numérico exacto. Omitirlo cuenta como cero y un valor negativo se rechaza. `expected_version`, si aparece, debe ser entero no negativo. `force_multipart:true` exige un archivo de más de cero bytes.

Los archivos de más de 50 MiB usan multiparte automáticamente. Para uno menor puedes pedirla con `force_multipart:true`. Las sesiones multiparte usan partes de 10 MiB e informan de `total_parts`. Las sesiones normales para archivos pequeños devuelven `resumable:null`.

El inicio comprueba cuota de almacenamiento, máximo por archivo de la credencial, políticas de extensión y tamaño del espacio de trabajo, almacenamiento por miembro, carpeta de destino, bloqueos y transferencias simultáneas. No hay cabecera `Idempotency-Key` independiente para este punto de conexión.

## Resultado esperado

La API devuelve HTTP 201 con `ok:true`, un `session_id` único, `upload_url`, datos normalizados de archivo y un objeto de instrucciones multiparte o `resumable:null`. Que exista la sesión no significa que un archivo esté completo.

## Problemas

`workspace_id is required`, `file_name is required` y `file_size must not be negative` indican que los datos de entrada no son válidos. `force_multipart must be a boolean` y `force_multipart requires a file_size greater than 0` explican errores de configuración multiparte. Un 403 sobre carpeta de referencia exige recrear la clave sin esa restricción incompatible con REST.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para crear una sesión de subida por API REST: página de API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para crear una sesión de subida por API REST: página de API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Sube mediante la API](/developers/api-upload-file)
- [Empieza con la API REST](/developers/rest-api-quickstart)
