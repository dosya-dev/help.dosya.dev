---
{
  "articleId": "hc-api-upload-file",
  "locale": "es",
  "revision": 1,
  "title": "Sube un archivo con la API REST",
  "summary": "Inicia una subida REST, envía bytes en un PUT o en partes reanudables, verifica el archivo guardado y recupérate con seguridad de límites, conflictos y respuestas perdidas.",
  "category": "developers",
  "articleSlug": "api-upload-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Evidencias: src/pages/developer/api.astro; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/pages/api/upload/init.ts; apps/api/src/pages/api/upload/init.force-multipart.unit.test.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/init-gates.ts; apps/api/src/lib/upload/extension-policy.ts; apps/api/src/lib/upload/body-pipeline.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/upload/content-hash.ts; apps/api/src/lib/upload/stale-multiparts.ts; apps/api/src/lib/upload/stale-multiparts.unit.test.ts; apps/api/src/lib/usage/durable-object.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/pages/api/upload/[sessionId].ts; apps/api/src/pages/api/upload/[sessionId].abort.unit.test.ts; apps/api/src/pages/api/upload/[sessionId].content-hash.unit.test.ts; apps/api/src/pages/api/upload/[sessionId]/status.ts; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts; apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].capped-body.unit.test.ts; apps/api/src/pages/api/upload/[sessionId]/complete.ts; apps/api/src/pages/api/upload/[sessionId]/complete.response-integrity.unit.test.ts; apps/api/src/lib/validation-policy.generated.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/versioned-write.unit.test.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/lib/listing/folder-listing-core.ts; apps/api/src/lib/versioned-write.allowance.unit.test.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/middleware.ts; apps/api/src/lib/upload/begin.ts. Contratos y pruebas del repositorio verificados en local. No se usaron solicitudes ni credenciales de producción.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API REST",
    "subida de archivos",
    "almacenamiento en la nube",
    "subida multiparte",
    "autenticación de API"
  ],
  "sourceRevision": 6,
  "sourceHash": "a86e962ffe2d04610cc22e3e78d6f39b3d4d9c75aa9f5e9de100de7a310a2b5b"
}
---
Sube un archivo por API REST abriendo una sesión, enviando sus bytes y leyendo la respuesta final con los datos del archivo. El inicio reserva una transferencia. **No** significa que el archivo guardado esté listo. Los archivos pequeños se completan con un PUT. Las subidas multiparte necesitan otra llamada para completar.

## Credencial y destino

Abre [Perfil → Claves API](https://app.dosya.dev/profile/api), elige **Crear clave API** y **Solo subidas**. Abre **Restricciones y caducidad → Protocolos**, elige **Solo los que elija** y marca **API REST**. Guarda en privado el token que se muestra una sola vez en **Generar clave**. Se admite fijar el espacio de trabajo. No se admite una carpeta de referencia en una clave normal por REST.

Necesitas `workspace_id` del destino y `folder_id` para una subcarpeta. Una clave de solo subida abre y consulta sesiones de subida, pero no lista archivos ni espacios de trabajo normales. Obtén IDs con una credencial de lectura autorizada aparte o de solicitudes de la aplicación con sesión iniciada. No amplíes temporalmente una clave de subida de producción solo para localizar su destino.

Para obtener IDs con una clave de lectura autorizada, define `DOSYA_READ_API_KEY` en privado y solicita la lista de espacios de trabajo:

```bash
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_READ_API_KEY"
```

Copia el `id` del espacio de trabajo previsto de `workspaces`. Solicita `GET /api/files?workspace_id=THAT_ID` con la misma autorización de lectura para inspeccionar la raíz. Copia el ID de una carpeta de destino de las carpetas devueltas. Para una carpeta anidada, añade `folder_id`. Usa esos IDs con la credencial de subida. Los nombres visibles no son IDs de API.

Tus permisos de miembro del espacio de trabajo deben incluir **upload_files** y acceso a la página de subida. El destino debe estar dentro de cualquier restricción de carpeta del miembro, ser visible para él y permitir contenido nuevo. Un bloqueo de carpeta o archivo, regla de extensión, cuota de almacenamiento del propietario, máximo por miembro o ajuste de transferencias simultáneas puede detenerla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" alt="Flujo para subir un archivo por API REST: crea la subida, transfiere bytes y complétala. Verifica que el archivo devuelto aparezca en la carpeta de destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flujo para subir un archivo por API REST: crea la subida, transfiere bytes y complétala. Verifica que el archivo devuelto aparezca en la carpeta de destino. <a class="workflow-map-full" href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-upload-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-upload-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: sube un archivo pequeño de prueba con curl

Define `DOSYA_API_KEY` en privado y sustituye el ID de ejemplo por uno real autorizado. El ejemplo necesita curl y Python 3. Crea un archivo de **12 bytes** y lo sube a la raíz del espacio de trabajo:

```bash
set -e
printf 'Hello dosya\n' > dosya-api-test.txt
DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
print(json.dumps({"workspace_id": sys.argv[1],
                  "file_name": "dosya-api-test.txt", "file_size": 12,
                  "mime_type": "text/plain"}))
PYTHON
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/upload/init' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary @upload-request.json -o upload-init.json
DOSYA_UPLOAD_PATH=$(python3 -c 'import json; print(json.load(open("upload-init.json"))["upload_url"])')
curl --fail-with-body --silent --show-error --request PUT \
  "https://api.dosya.dev$DOSYA_UPLOAD_PATH" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: text/plain' \
  --data-binary @dosya-api-test.txt -o upload-result.json
python3 -m json.tool upload-result.json
```

Detente si falla el inicio. No ejecutes el PUT con una ruta anterior. Añade `"folder_id": "REPLACE_WITH_FOLDER_ID"` al JSON para una carpeta de destino conocida. Los nombres se normalizan para quitar separadores de ruta, recorridos de directorio y controles. Después se comprueba el máximo de **255 caracteres**. Envía en `file_size` el tamaño real en bytes como número entero, no MB ni texto con formato.

El inicio devuelve **201** con `session_id`, `upload_url`, `workspace_id`, `file_name`, `file_size`, `mime_type`, `extension`, `region` y `resumable`. Hasta **52.428.800 bytes (50 MiB)** inclusive, `resumable` es nulo salvo si se pidió `force_multipart: true`. La región viene del espacio de trabajo. La indicada por el cliente no mueve el archivo.

La respuesta **201** del PUT contiene `ok: true` y `file`, con `id`, `name`, `size_bytes`, `version`, `region`, `content_hash`, `hash_verified` y `etag`. Contrasta `size_bytes` con el archivo local y guarda el ID. Una clave de solo subida verifica la finalización por estado de sesión. Usa la lista con sesión iniciada o una clave de lectura para inspeccionar el archivo aparte. Subir por sí solo no crea un enlace público ni envía correo a un destinatario.

## Transferencia multiparte y reanudación

Por encima de 50 MiB, usa los valores `resumable` devueltos. Las partes son de **10.485.760 bytes (10 MiB)**, salvo la final más corta. `total_parts` es tamaño declarado dividido por tamaño de parte, redondeado hacia arriba. Un archivo de tamaño positivo puede pedir `force_multipart: true`. Se rechaza forzar una subida multiparte de cero bytes.

Para un archivo local mayor, crea un JSON de inicio nuevo con su tamaño real. No conserves los valores de prueba de 12 bytes. Este comando Python sustituye `upload-request.json` usando el espacio de trabajo elegido. Cambia `path` y añade un `folder_id` conocido si hace falta:

```bash
python3 - "$DOSYA_WORKSPACE_ID" <<'PYTHON' > upload-request.json
import json, sys
from pathlib import Path
path = Path("REPLACE_WITH_LOCAL_FILE_PATH")
print(json.dumps({"workspace_id": sys.argv[1], "file_name": path.name,
                  "file_size": path.stat().st_size,
                  "mime_type": "application/octet-stream"}))
PYTHON
```

Ejecuta el `POST /api/upload/init` anterior con ese cuerpo y guarda la respuesta en `upload-init.json`. Usa el mismo archivo local sin cambios en el programa siguiente. Conserva el JSON de inicio correcto para reanudar la misma sesión tras un corte. Este programa Python 3 envía partes ausentes en orden y completa la subida. Guárdalo como `resume-upload.py`, define en privado la variable `DOSYA_API_KEY` y ejecuta `python3 resume-upload.py PATH_TO_UNCHANGED_FILE upload-init.json`. Necesita un inicio con `resumable` no nulo:

```python
import json, os, sys
from pathlib import Path
from urllib.request import Request, urlopen

base = "https://api.dosya.dev"
init = json.loads(Path(sys.argv[2]).read_text())
r = init["resumable"]
if r is None:
    raise SystemExit("Use the single PUT flow for this session")
file = Path(sys.argv[1])
if file.stat().st_size != init["file_size"]:
    raise SystemExit("Local size changed; open a new upload session")
headers = {"Authorization": "Bearer " + os.environ["DOSYA_API_KEY"]}

def call(path, method="GET", body=None):
    req = Request(base + path, data=body, method=method,
                  headers={**headers, "Content-Type": "application/octet-stream"})
    with urlopen(req) as response:
        return json.load(response)

state = call(r["status_url"])
if state["status"] == "complete":
    print("Already complete; file:", state["file_id"])
    raise SystemExit(0)
if state["status"] == "failed":
    raise SystemExit("Session failed; open a fresh session and resend the file")
done = set(state["uploaded_parts"])
with file.open("rb") as stream:
    for number in range(1, r["total_parts"] + 1):
        chunk = stream.read(r["part_size"])
        if number not in done:
            call(r["part_upload_url"] + "/" + str(number), "PUT", chunk)
result = call(r["complete_url"], "POST", b"")
print("Stored file:", result["file"]["id"], "bytes:", result["file"]["size_bytes"])
```

Mantén el archivo local sin cambios. Igual tamaño no garantiza igual contenido. Los números de parte empiezan por uno y no deben superar `total_parts`. Reintentar una registrada devuelve su ETag guardado con `already_uploaded: true`. No sustituye sus bytes. HTTP **413** con `Part exceeds the 10 MB part size` indica una parte excesiva. Las vacías se rechazan con `Empty part data`.

Para completar, envía `POST` a `complete_url`. El servidor ya registra las partes, así que no hace falta un array de ETags del cliente. Si faltan partes, dice `Only N of M parts uploaded. Upload remaining parts before completing.` Consulta el estado, envía las partes que faltan y completa otra vez. No repitas el inicio como operación idempotente: abre otra sesión y ninguna cabecera `Idempotency-Key` protege este punto de conexión.

## Esperas agotadas, conflictos y recuperación segura

`GET /api/upload/{session_id}/status` devuelve `status`, `bytes_uploaded`, `uploaded_parts`, `part_size`, `total_parts`, `has_multipart` y `file_id`. `file_id` es nulo hasta completar. Si pierdes una respuesta final, consulta primero este punto de conexión. Una sesión `complete` y su ID permiten recuperarla sin subir otra versión.

Una sesión pendiente nunca iniciada puede retirarse tras **10 minutos** sin actividad. Las subidas multiparte iniciadas quedan sujetas a retirada tras **24 horas** sin una escritura completada. La depuración no promete una caducidad exacta. Reinicia una retirada con otro inicio y reenvía todas las partes. Una reserva de transferencia simultánea de la credencial caduca tras **15 minutos** sin renovar. Las solicitudes de partes renuevan la reserva de una subida activa.

| Error | Solución |
| --- | --- |
| **403**, `You don't have upload permission in this workspace` | Pide la acción necesaria al administrador del espacio de trabajo o elige un destino permitido. |
| **403**, `You don't have access to the upload page` | El rol necesita acceso a la página y permiso de subida para REST. |
| **404**, `Destination folder not found` | Confirma que el ID está en este espacio de trabajo y es visible. No lo sustituyas por un nombre de carpeta. |
| **403**, `folder_locked` | Resuelve el bloqueo con un administrador autorizado antes de reintentar. |
| **400**, `File exceeds the … GB size limit for this workspace` | Usa un archivo menor o pide al administrador cambiar esa regla del espacio de trabajo. |
| **413** por tamaño de archivo de la credencial | Sustituye la clave solo si se autoriza un máximo mayor. El servidor también comprueba bytes recibidos. |
| **400** con `error_code: concurrent_upload_limit` | Completa o cancela otras transferencias. Inspecciona `max_concurrent_uploads` en la respuesta. |
| **409**, `Upload session is already complete` | Consulta el estado y recupera el ID de archivo guardado. |
| **429** o **503** recuperable | Respeta `Retry-After`. Conserva el estado multiparte y reintenta partes ausentes en vez de abrir sesiones de sustitución paralelas. |

Los controles de almacenamiento, tamaño y extensión, máximo por miembro y subidas simultáneas se aplican antes de validar el destino y la versión. Al completar, se comprueban de nuevo los límites aplicables con los bytes recibidos. Superar el inicio no garantiza que se complete.

Una subida con el mismo nombre puede ser otra versión de un archivo existente si tus permisos lo permiten. Subir no siempre crea uno nuevo. Para sustituirlo deliberadamente, envía `file_id` y el último `expected_version` visto al iniciar. Una versión obsoleta causa **409** `version_conflict`. Actualiza los datos y decide si quieres sustituir los datos nuevos. Usa un nombre de prueba único para evitar cambiar versiones por error. La regla de conservación max_versions del espacio de trabajo puede depurar definitivamente objetos de versiones antiguas tras sustituir. Si no hay ajuste, se conservan **10 entradas de versión** por defecto. Guarda cualquier revisión anterior necesaria antes de sustituir. No supongas un historial ilimitado.

Para abandonar una sesión sin acabar, envía `DELETE /api/upload/{session_id}` con la misma autorización. Aborta el almacenamiento parcial y retira la sesión. Si no existe o falló, devuelve `ok: true` con `already_gone: true`. Las completadas devuelven **409** y este punto de conexión no las elimina. Cancelar descarta progreso sin guardar. No deshace un archivo o versión completados.

Para un solo PUT, puedes enviar `X-Dosya-Sha256` con exactamente 64 caracteres hexadecimales del SHA-256 esperado. Un resumen coincidente fija `hash_verified: true`. Una discrepancia es **400** `hash_mismatch`, con hashes esperado y recibido. Sin cabecera, false significa que no se indicó resumen, no que fallara la verificación. Completar una subida multiparte no ofrece la misma garantía del resumen que un PUT. Verifica los bytes descargados aparte si la integridad es esencial.

No incluyas tokens en trazas y guarda los metadatos de sesión en privado. Un token perdido no se recupera de su fila enmascarada. Revoca credenciales comprometidas. No envíes cabeceras de autorización de subida a soporte.

## Resultado esperado

Una sesión completada identifica un archivo persistente en el espacio de trabajo y carpeta elegidos. Los bytes devueltos reflejan el cuerpo recibido. Un destino existente del mismo nombre puede tener una versión nueva. Confirma ID, tamaño y versión antes de marcar la transferencia como correcta.

## Guías relacionadas

- [Crea una credencial de API con ámbito limitado](/developers/api-key)
- [Verifica los bytes del archivo descargándolos](/developers/api-download-file)
