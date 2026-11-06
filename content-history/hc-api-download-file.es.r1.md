---
{
  "articleId": "hc-api-download-file",
  "locale": "es",
  "revision": 1,
  "title": "Descarga un archivo con la API REST",
  "summary": "Obtén una URL firmada de descarga REST, elige su validez o la versión del archivo, descarga y verifica bytes y resuelve fallos de bloqueo, permisos y uso.",
  "category": "developers",
  "articleSlug": "api-download-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Evidencias: apps/api/src/pages/api/files/[id]/download-url.ts; apps/api/src/lib/download-ttl.ts; apps/api/src/lib/download-ttl.unit.test.ts; apps/api/src/lib/files/download-grant-core.ts; apps/api/src/pages/api/files/[id]/download-url.access.unit.test.ts; apps/api/src/lib/files/version-one.ts; apps/api/src/pages/api/files/[id]/unlock.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/middleware.ts; apps/api/src/lib/r2-presign.ts; apps/api/src/lib/usage/enforce.ts; apps/api/src/lib/usage/plan-limits.ts; apps/web/src/components/api-keys/create-key-dialog.tsx. Contratos y pruebas del repositorio verificados en local. No se usaron solicitudes ni credenciales de producción.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API REST",
    "descarga de archivos",
    "almacenamiento en la nube",
    "URL firmada de descarga",
    "autenticación de API"
  ],
  "sourceRevision": 6,
  "sourceHash": "97c9d3f3a1550e770be7e327834f9d58c3e91ebc1a2aa4b7ec893964a80994f5"
}
---
Descarga un archivo guardado por API REST en dos solicitudes: obtén una URL temporal autorizada de `GET /api/files/{file_id}/download-url` y úsala para descargar del almacenamiento. La autorización devuelve JSON, no bytes ni redirección. Mantén la URL privada: cualquiera que la tenga puede descargar el objeto autorizado hasta que caduque.

## Elige un archivo que puedas descargar

Usa una clave de API **Solo lectura** o **Acceso completo** con **API REST** habilitada. Créala en **Perfil → Claves API → Crear clave API** si hace falta y guarda el token completo antes de cerrar la vista que lo muestra una sola vez. Fijar un espacio de trabajo puede restringir la clave. Este protocolo rechaza claves normales ancladas a carpetas.

Usa `GET /api/files?workspace_id=WORKSPACE_ID` para buscar un ID de archivo. Añade `folder_id` si buscas en una carpeta concreta. El archivo debe estar en un espacio de trabajo al que pertenezcas, dentro de cualquier restricción de carpeta del miembro, ser visible para ti y permitir descargas. Tu rol necesita acceso a la página de archivos y **download_files**. Poder previsualizarlo no basta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-download-file-workflow-map-2026-10-14.webp" alt="Flujo de descarga de un archivo por API REST: solicita la URL autorizada, úsala pronto y verifica que los bytes descargados coincidan con el archivo de origen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flujo de descarga de un archivo por API REST: solicita la URL autorizada, úsala pronto y verifica que los bytes descargados coincidan con el archivo de origen. <a class="workflow-map-full" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: solicita y usa la autorización de descarga

Define `DOSYA_API_KEY` en privado y sustituye el identificador de archivo de ejemplo. Este ejemplo de Bash usa curl y Python 3, guarda la autorización de descarga con permisos de archivo privados y no muestra su URL firmada:

```bash
set -e
umask 077
DOSYA_FILE_ID='REPLACE_WITH_FILE_ID'
DOSYA_GRANT_FILE=$(mktemp)
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/files/$DOSYA_FILE_ID/download-url" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o "$DOSYA_GRANT_FILE"
python3 - "$DOSYA_GRANT_FILE" <<'PYTHON'
import json, sys
from urllib.request import urlopen
grant = json.load(open(sys.argv[1]))
with urlopen(grant["url"]) as response, open("dosya-download.bin", "wb") as output:
    while chunk := response.read(1024 * 1024):
        output.write(chunk)
from pathlib import Path
actual = Path("dosya-download.bin").stat().st_size
if actual != grant["size"]:
    raise SystemExit(f"Size mismatch: received {actual}, expected {grant['size']}")
print("Downloaded", grant["name"], "bytes:", actual, "region:", grant["region"])
PYTHON
rm -f "$DOSYA_GRANT_FILE"
```

Detente si falla la autorización de descarga en vez de leer un archivo JSON anterior. El ejemplo exige Python **3.8 o posterior**. Escribe en `dosya-download.bin`. Elige otro nombre de salida local antes de repetirlo si necesitas conservar una descarga anterior.

Una autorización **200** contiene los campos necesarios: `url`, `size` en bytes, `name` y `region`. Esta ruta no incluye `ok: true`. Descarga de `url` tal como se devuelve, con todos los parámetros de firma, sin enviar la clave de API de dosya al almacenamiento. La autorización comprueba tus derechos. El almacenamiento usa la firma de la URL.

Contrasta el tamaño descargado con `size`. Para verificar mejor la integridad, compara un SHA-256 local con una suma de comprobación fiable del origen. Coincidir en nombre o tamaño no prueba que el contenido sea idéntico. Guarda la identidad del archivo y versión elegidos junto al resultado.

## Validez de la URL, versiones y consumo

| Parámetro de consulta | Comportamiento admitido |
| --- | --- |
| `ttl` | Segundos enteros. Por defecto, **300 segundos (5 minutos)**. Los valores positivos se limitan a **3.600 segundos (1 hora)**. Si falta, es inválido o no positivo, usa 300. |
| `version` | Un número de versión positivo elige esa revisión guardada. Omítelo para el archivo actual. Una versión válida inexistente devuelve **404** `Version not found`. |
| `region` | Región esperada opcional. Si no coincide, devuelve **404** `File not found`. No redirige el archivo a otra ubicación. |
| `ut` | Token de desbloqueo válido de este usuario para su archivo con bloqueo completo, si se exige. No evita controles de rol ni visibilidad. |

Por ejemplo, `/api/files/FILE_ID/download-url?version=1&ttl=3600` solicita la primera versión con una URL válida una hora. Se admite la inicial de un archivo nunca editado aunque no exista una entrada de versión anterior. Usa enteros positivos explícitos. Un `version` mal formado no elige una revisión de forma fiable.

La caducidad afecta a solicitudes Range posteriores y al primer GET. Para descargas o reproducción largas, pide validez suficiente hasta el máximo de una hora. Si el almacenamiento rechaza una URL caducada, obtén otra autorización con una credencial aún válida. Editar los parámetros de caducidad de la URL anterior invalida su firma.

La cuota de bytes de descarga aplicable a la credencial o plan se consume según el tamaño completo de la versión elegida **al emitir la autorización**, aunque nunca descargues o solo leas un rango. Repetirla puede consumirla varias veces. Reutiliza una autorización privada sin caducar dentro de la tarea prevista en vez de pedir URL por fragmento. El evento de auditoría registra la emisión. No prueba que un destinatario recibiera todos los bytes.

## Diagnostica una descarga no disponible

| Estado y error | Significado y solución |
| --- | --- |
| **401**, `Invalid or expired API key` | Sustituye el token ausente, revocado o caducado antes de pedir otra autorización. |
| **403**, `Access denied` | No eres miembro del espacio de trabajo del archivo. |
| **403**, `This file is outside the folder you're confined to` | La restricción de carpeta del miembro excluye este archivo. |
| **403**, `You don't have download permission` | Pide a un administrador el permiso de descarga. Previsualizar no lo sustituye. |
| **403**, `This file is view-only and cannot be downloaded` | Respeta su bloqueo de solo lectura. Este punto de conexión no dará bytes descargables. |
| **403**, `This file is locked. Enter the lock password to access it.` | Obtén un token de desbloqueo válido por el flujo autorizado y envía `ut`. |
| **403**, `Invalid or expired unlock token. Please re-enter the password.` | Repite el desbloqueo autorizado. El token anterior ya no vale. |
| **404**, `File not found` | Revisa ID y región opcional. Contenido oculto y carpetas superiores bloqueadas usan deliberadamente la respuesta de contenido ausente. |
| **429** con `Retry-After` | Espera los segundos indicados. El límite de solicitudes o bytes de descarga de la clave puede rechazar la autorización antes de crear una URL. |
| **500**, `Download failed: …` | Falló la firma de URL. Guarda el error sin datos sensibles y reintenta más tarde. No publiques datos del almacenamiento ni credenciales en registros. |

Puedes desbloquear un archivo con bloqueo completo mediante `POST /api/files/{file_id}/unlock` y JSON `{"password":"REPLACE_WITH_LOCK_PASSWORD"}`. El `unlock_token` devuelto vale **una hora**, pertenece a quien solicita y no quita el bloqueo. Ese POST exige ámbito completo: una clave REST de solo lectura no puede llamarlo. Usa otra credencial de acceso completo autorizada o la aplicación con sesión iniciada para ese paso de contraseña. Mantén el token privado. Evita adivinar contraseñas repetidamente. El desbloqueo tiene límite de solicitudes.

Antes de firmar la URL se comprueban pertenencia al espacio de trabajo, acceso a la página de archivos, restricción, permiso de descarga, ocultación y bloqueos superiores, bloqueo del propio archivo, versión y cuota de bytes. La caducidad de la autorización no elimina el archivo guardado. Descargar no crea un enlace para compartir ni avisa a un destinatario elegido.

## Protege la copia descargada y la URL

Revocar la clave de API impide obtener nuevas autorizaciones autenticadas. No revoca una URL de almacenamiento ya emitida. Deja que caduque pronto. No incluyas URL firmadas en capturas, informes, registros de consultas ni analíticas. No ejecutes comandos con trazado del intérprete mientras haya secretos.

El archivo local es una copia independiente que controlas. Eliminar o cambiar el archivo de la nube no la quita. Elimina el archivo temporal de autorización tras usarlo y guarda los datos descargados con los permisos que exija su contenido.

## Resultado esperado

Tu archivo local tiene la versión elegida y el tamaño que indica la autorización. El archivo guardado sigue en su espacio de trabajo. La URL temporal da acceso solo mientras es válida y la copia descargada sigue disponible con independencia de ese plazo.

## Guías relacionadas

- [Autentícate y lista espacios de trabajo por API REST](/developers/rest-api-quickstart)
- [Gestiona la credencial de las autorizaciones de descarga](/developers/api-key)
