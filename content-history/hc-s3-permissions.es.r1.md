---
{
  "articleId": "hc-s3-permissions",
  "locale": "es",
  "revision": 1,
  "title": "Restringe las credenciales S3 y verifica el acceso",
  "summary": "Limita una credencial S3 por permiso, protocolo, espacio de trabajo, carpeta, dirección, horario y uso. Comprueba operaciones con objetos permitidas y rechazadas.",
  "category": "developers",
  "articleSlug": "s3-permissions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Se verificaron los controles de claves de API, creación de credenciales S3, controles de rol, carpetas de referencia, errores de ámbito, ajustes del punto de conexión y límites de solicitudes en apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/web/src/lib/api-keys.ts; apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/s3/operations/scope.upload-cannot-read.unit.test.ts. Solo evidencias del repositorio local. Sin solicitudes a producción. Corrección específica comprobada el 22/10/2026 con apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts y apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts: distinguir rechazos de uso XML de límites de solicitudes JSON separados, corregir el orden de controles de la pasarela y adaptar los reintentos al motivo del rechazo. Se conserva el alcance original de la fecha de revisión completa y capturas. No se hicieron solicitudes remotas.",
  "related": [
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-api-key-folder"
  ],
  "keywords": [
    "permisos S3",
    "error S3 AccessDenied",
    "clave S3 restringida a una carpeta",
    "clave S3 de solo lectura",
    "credenciales S3 con mínimo privilegio"
  ],
  "sourceRevision": 7,
  "sourceHash": "aad2335dd6f30fedb2647875305c7ecf21f90ebc78760b5369779e0d3e0db641"
}
---
Cada solicitud S3 debe superar todos los límites de la credencial y el espacio de trabajo. El permiso de la clave de API limita la operación. **Protocolos** debe admitir la pasarela S3. Los ajustes de espacio de trabajo y carpeta restringen la ubicación y el rol actual puede reducir más el acceso. Crear la credencial correctamente no anula cambios posteriores de rol o pertenencia.

## Pasos

dosya ofrece tres permisos de clave de API para S3:

| Permiso | Uso previsto de S3 | Operaciones rechazadas expresamente |
| --- | --- | --- |
| **Solo lectura** | Listar contenedores y objetos, revisar metadatos y descargar objetos. | Subir devuelve `API key scope 'read' cannot upload files`. Eliminar y copiar también exigen acceso completo. |
| **Solo subidas** | Añadir objetos nuevos sin exponer contenido guardado. | Listar devuelve `API key scope 'upload' cannot list files`. Leer devuelve `API key scope 'upload' cannot download files`. |
| **Acceso completo** | Leer, subir, copiar, mover mediante operaciones admitidas del cliente y eliminar si el rol lo permite. | Se aplican permisos de rol, bloqueos, carpetas de referencia, límites de uso y política del espacio de trabajo. |

Eliminar un objeto S3 mueve el archivo a la papelera y devuelve 204. No libera almacenamiento de inmediato. La clave necesita **Acceso completo** y el rol, `delete_own_files` o `delete_any_file` para ese objeto. Trata `aws s3 rm` como acción destructiva aunque aún pueda recuperarse de la papelera.

## Crea una clave con acceso limitado

1. Inicia sesión en [Perfil → Claves API](https://app.dosya.dev/profile/api) y selecciona **Crear clave API**.
2. En **¿Para qué sirve?**, pon una etiqueta para ese cliente. Elige **Solo lectura**, **Solo subidas** o **Acceso completo** en **¿Qué puede hacer?**
3. Expande **Restricciones y caducidad** y abre **¿Cuál es su alcance?**
4. En **Protocolos**, elige **Solo los que elija** y marca **Pasarela S3**. Si no marcas S3, la activación muestra **No permitido** y la pasarela devuelve `This API key is not permitted to use the S3 gateway`.
5. Selecciona el **Espacio de trabajo** exacto. Elige **Carpeta** si el cliente solo debe ver esa carpeta y sus descendientes. Con una credencial fijada a una carpeta, esta pasa a ser la raíz S3.
6. Añade **Rangos de IP permitidos**, **Solo en un horario semanal** o límites en **¿Cuánto puede usar?** si las necesidades son estables. Dejar el uso vacío no fija límites explícitos de clave. Aún se aplican los límites del plan y del rol.
7. Elige caducidad, revisa la frase que describe la clave y selecciona **Generar clave**. Guarda el valor `dos_` que se muestra una vez.
8. Expande la nueva clave. Junto a **Credenciales S3**, selecciona **Activar** y guarda `access_key_id` y `secret_access_key` cuando se revelen. La clave secreta no se recupera después.

Las credenciales S3 heredan el ámbito, el alcance, las condiciones de origen, la caducidad y los límites de uso de la clave. Si ya existen, la activación devuelve `S3 credentials already exist for this API key. Delete and recreate to regenerate.` No puedes editar claves de API creadas. Usa **Duplicar ajustes**, crea el reemplazo corregido, pruébalo y revoca después la clave antigua.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" alt="Mínimo privilegio S3: permiso de clave de API y alcance de carpeta, prueba de objeto permitida y prueba rechazada fuera del límite." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba una operación S3 necesaria y una solicitud sin cambios fuera del límite declarado de la clave antes de mover datos de producción. <a class="workflow-map-full" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Crear clave API de dosya: protocolos, espacio de trabajo, alcance de carpeta y caducidad." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Elige la pasarela S3 expresamente y fija la credencial al menor espacio de trabajo o carpeta que necesite el cliente. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Configura el cliente

Usa el punto de conexión `https://api.dosya.dev/s3`, región `us-east-1` e ID del espacio de trabajo como nombre del contenedor. El nombre visible no identifica un contenedor.

```bash
export AWS_ACCESS_KEY_ID='REPLACE_WITH_DOSYA_ACCESS_KEY_ID'
read -r -s -p 'S3 secret: ' AWS_SECRET_ACCESS_KEY
printf '\n'
export AWS_SECRET_ACCESS_KEY

DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 ls "s3://$DOSYA_WORKSPACE_ID/"
```

Con una clave fijada a una carpeta, las rutas empiezan ahí. No antepongas su ruta de la web: buscarías un descendiente con ese nombre dentro de la carpeta de referencia.

## Prueba ambos lados del límite

Usa un archivo no confidencial y comandos adecuados al ámbito elegido:

```bash
printf 'S3 permission check\n' > s3-permission-check.txt

# Upload test: suitable for Upload only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp s3-permission-check.txt "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt"

# Read test: suitable for Read only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt" ./received.txt
```

Después, haz una solicitud sin cambios que deba fallar: listar con clave de solo subidas, subir con clave de solo lectura, usar otro ID con clave fijada a un espacio de trabajo o pedir una ruta hermana fuera de la carpeta de referencia. Espera un error XML S3 con HTTP 403 y `AccessDenied`. Otro espacio de trabajo devuelve `This API key is pinned to a different workspace`.

El rol del espacio de trabajo debe incluir **Usar la pasarela S3**. Listar objetos exige también acceso a la página de archivos. Descargar necesita `download_files`. Subir, `upload_files`. Crear automáticamente carpetas de ruta ausentes necesita `create_folders`. Los rechazos incluyen `This role is not permitted to use the S3 gateway`, `This role cannot list files`, `Download not allowed`, `Upload not allowed` y `Creating folders is not allowed`.

Hay límites separados de 600 solicitudes/minuto por usuario y 1.200 por IP. Antes, la pasarela comprueba los límites explícitos de uso de solicitudes de clave y rol. Un rechazo de uso devuelve HTTP `429`, XML `SlowDown` y `Retry-After`. Los límites separados devuelven HTTP `429`, JSON `{"ok":false,"error":"Too many requests"}` y `Retry-After`. Lee el motivo y respeta `Retry-After`. Reduce la concurrencia si ese es el motivo. Esperar o sustituir una credencial válida no repone una cuota de bytes agotada.

## Caducidad, carpetas de referencia y revocación

Una clave de API caducada no autentica ni genera credenciales S3. Si se elimina o envía a la papelera la carpeta de referencia, las solicitudes fallan con `This API key's anchor folder is no longer available`. Un miembro restringido después a otra carpeta no puede usar una carpeta de referencia de credencial fuera de la rama permitida.

Revocar la clave de API impide autenticar su token Bearer y la clave de acceso S3 asociada. No se puede deshacer. Actualiza el cliente S3 con un reemplazo probado antes de quitar la credencial de una copia de seguridad o automatización. Los archivos ya subidos siguen en dosya. Revocar no los elimina ni retira.

## Resultado esperado

La operación necesaria funciona dentro del contenedor y la carpeta elegidos. La solicitud prevista fuera de ellos o con ámbito incorrecto devuelve `AccessDenied`. La fila muestra permiso, protocolo S3, alcance, caducidad y último uso para auditar y revocar la credencial por separado.

## Guías relacionadas

- [Conecta un cliente compatible con S3](/integrations/s3-connect)
- [Elige permiso de lectura, subida o acceso completo](/developers/api-key-scopes)
- [Fija una clave a una carpeta](/developers/api-key-folder-access)
