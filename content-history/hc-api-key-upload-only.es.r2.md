---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "es",
  "revision": 2,
  "title": "Crea una clave de API de dosya solo para subidas",
  "summary": "Crea una clave REST de solo subidas, inicia y completa la transferencia de un archivo sin acceso al listado y comprueba el resultado en la respuesta o desde otra vista fiable.",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisión local del 2026-12-11 frente a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/create-only.ts y apps/api/src/pages/api/upload/init.create-only.unit.test.ts. Estado en producción: el rechazo por nombre repetido ya está activo; los ejemplos de esta revisión no se ejecutaron en el servicio real.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-backup"
  ],
  "keywords": [
    "clave de API solo para subidas",
    "operaciones con claves de API",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "7d549988f2ebec5acea0718b4959210b0ef977afc754564b5cd4fa74e6d12508"
}
---
Una credencial REST **Solo subidas** permite crear carpetas y ejecutar una transacción de subida, incluida su consulta de estado. Después no puedes listar el archivo con la misma clave.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="Cuatro paneles: clave REST de Solo subidas, transferencia con nombre único, registro de finalización guardado y GET de archivos rechazado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: clave REST de Solo subidas, transferencia con nombre único, registro de finalización guardado y GET de archivos rechazado. <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Configuración compatible

La tarjeta de permisos dice **Añadir archivos nuevos. No permite leer ni eliminar lo que ya hay.** Elige **API REST** y fija un espacio de trabajo si puedes. Una carpeta de referencia bloquea todo REST: elige el destino con `folder_id` en cada cuerpo de inicio de subida.

Una subida REST normal exige `upload_files` y `access_upload` en el rol del espacio de trabajo. Solo SFTP omite `access_upload` porque su pasarela se controla con `access_sftp`. Crear una carpeta de destino exige además `create_folders`.

## Pasos

1. Abre **Perfil → Claves API**, pulsa **Crear clave API**, nombra la tarea de recepción y elige **Solo subidas**.
2. En **Restricciones y caducidad**, activa **API REST**, fija el espacio de trabajo de destino y deja sin configurar la carpeta de referencia.
3. Genera el secreto visible una sola vez e inicia una subida de prueba pequeña de nombre único mediante `POST /api/upload/init` y el `folder_id` previsto.
4. Envía los bytes por las URL devueltas para PUT único o multiparte. Conserva `file.id` y el `size_bytes` real de la respuesta de finalización.
5. Intenta `GET /api/files?workspace_id=wks_…` con esa credencial y comprueba que se rechace por ámbito y no devuelva un listado.
6. Verifica el archivo nuevo con el registro de finalización, la interfaz de dosya o una credencial de lectura fiable independiente. Revoca la clave de prueba si es desechable.

## Operaciones permitidas y rechazadas

Todo el prefijo `/api/upload` se considera escritura, incluida su ruta GET de estado. Así, la clave que creó la sesión puede reanudarla. `POST /api/folders` también es escritura. Solo subidas excluye lecturas normales, movimientos, eliminaciones y cambios administrativos.

El listado rechazado devuelve `This credential's scope is 'upload' and cannot perform GET /api/files`. Antes de ese punto, las reglas de protocolo, espacio fijado, rol, tamaño, cuota, extensión, bloqueo o simultaneidad pueden rechazar la subida con sus propios mensajes.

Una clave Solo subidas nunca modifica un archivo que ya existe. Si la carpeta de destino ya tiene un archivo activo con el mismo nombre, o la solicitud indica el ID de un archivo existente, la subida se rechaza antes de guardar ningún byte: `This API key can only upload new files; it cannot replace an existing file.` Un archivo con el mismo nombre que está en la papelera no bloquea la subida, y el archivo nuevo se crea a su lado. Si la tarea debe reenviar archivos modificados como versiones nuevas, usa una [clave Copia de seguridad](/developers/api-key-backup). Para eliminar después un archivo subido, sigue el flujo normal de la papelera.

## Resultado esperado

El registro de subida identifica el archivo guardado, se verifica el destino desde una vista independiente y la misma clave recibe un 403 al intentar enumerar archivos del espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para crear una clave de solo subidas: página general de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para crear una clave de solo subidas: página general de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea una clave de API](/developers/api-key)
- [Elige ámbitos de la clave](/developers/api-key-scopes)
- [Crea una clave de API para copias de seguridad](/developers/api-key-backup)
