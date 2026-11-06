---
{
  "articleId": "hc-s3-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve problemas de autenticación y acceso S3 en dosya",
  "summary": "Usa el código de error S3 para corregir credenciales, ajustes SigV4, restricciones de espacio de trabajo, permisos, límites de archivo, cuota o límites de solicitudes.",
  "category": "troubleshooting",
  "articleSlug": "s3",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/web/src/pages/integrations/s3.tsx; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/lib/s3/operations/list-buckets.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/complete-multipart.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/usage/enforce.ts. No se hicieron solicitudes S3 a producción.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "dosya S3 SignatureDoesNotMatch",
    "error S3 InvalidAccessKeyId",
    "error S3 AccessDenied",
    "error S3 SlowDown"
  ],
  "sourceRevision": 6,
  "sourceHash": "0396cd322a6ffa030de43a2d47cf0c2d9fbef02d3799d853001d16fb515119b4"
}
---
Guarda el código de error S3 completo, el mensaje, el estado HTTP y la hora antes de cambiar el perfil. La autenticación se evalúa antes que el permiso de protocolo, el espacio de trabajo fijado, la pertenencia, la carpeta de referencia, el rol y la política de subida. Corregir una capa puede revelar el rechazo de la siguiente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-workflow-map-2026-10-14.webp" alt="Diagnóstico S3: valida las credenciales DOSYA y el perfil SigV4 por ruta, lista el espacio de trabajo fijado y prueba una operación de objeto permitida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Empieza por listar un contenedor o prefijo en solo lectura. Prueba a subir o eliminar solo tras confirmar la identidad, el espacio de trabajo y la visibilidad. <a class="workflow-map-full" href="/screenshots/s3-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Copia los valores actuales de **Integraciones → S3** y de la fila de su clave de API:

| Campo del cliente | Valor requerido |
| --- | --- |
| Punto de conexión | `https://api.dosya.dev/s3` |
| Región | `us-east-1` |
| Firma | AWS Signature Version 4 |
| Direccionamiento | Direccionamiento por ruta; `forcePathStyle: true` en el SDK de AWS para JavaScript |
| Clave de acceso | ID generado que empieza por `DOSYA`, no la clave de API `dos_…` |
| Clave secreta | Secreto S3 de 40 caracteres asociado a ese ID de acceso |
| Contenedor | ID exacto del espacio de trabajo, como `ws_example`, no su nombre |

No pongas el contenedor en el nombre del host. Una clave restringida a una carpeta mantiene el ID del espacio de trabajo como contenedor. Las claves de objeto son relativas a la carpeta de referencia: si es `Projects`, `checks/a.txt` llega a `Projects/checks/a.txt`. Añadir `Projects/` otra vez busca en una ruta anidada incorrecta.

La clave secreta S3 no se puede recuperar después. Si la fila indica **(La clave secreta no se puede recuperar. Para renovarla, revoca la clave y crea otra.)** y perdiste el secreto del cliente, crea otra clave y otro par de credenciales. Actualiza los clientes, confirma la sustitución y revoca la clave anterior. La revocación es definitiva, pero no elimina archivos.

## Identifica la respuesta exacta

| Resultado S3 | Causa que revisar | Solución |
| --- | --- | --- |
| `InvalidAccessKeyId` / **The access key ID does not exist** | ID erróneo, clave revocada/caducada o clave `dos_…` pegada | Copia el ID de acceso `DOSYA…` de la fila correcta. Si ya no está activa, crea otro par. |
| `SignatureDoesNotMatch` / **The request signature does not match** | El secreto no corresponde al ID o se firmó otro punto de conexión, ruta o consulta | Introduce el secreto asociado, el punto de conexión, la región y el direccionamiento por ruta. Descarta la solicitud fallida y deja que el SDK firme otra. |
| `AccessDenied` / **This API key is not permitted to use the S3 gateway** | La restricción de protocolo excluye S3 | Crea o sustituye la clave con **Pasarela S3** seleccionado en **Protocolos**. |
| **This API key is pinned to a different workspace** | No coinciden el contenedor y el espacio fijado en la clave | Usa el ID del contenedor del espacio fijado o crea otra clave con restricción igualmente concreta. |
| **This role is not permitted to use the S3 gateway** | Al rol del miembro le falta el permiso de acceso S3 | Pide al propietario o administrador que conceda el permiso S3 al rol. Una clave más amplia no anula el rol. |
| `NoSuchBucket`, objeto ausente o lista inesperadamente vacía | ID de espacio incorrecto, ruta relativa a carpeta, pertenencia restringida, estado oculto/bloqueado o papelera | Lista el contenedor/raíz permitido y forma la ruta con los nombres devueltos. Compara con **Archivos** en la cuenta del propietario de la clave. |
| **Upload not allowed**, **Creating folders is not allowed** u **Object is locked** | El ámbito/rol impide la operación o el destino está bloqueado | Elige una operación y un destino permitidos. No amplíes la clave sin confirmar el rol del usuario. |
| `EntityTooLarge` | El objeto supera la política de tamaño o el límite activo de clave/rol | Lee el mensaje, usa un archivo admitido o pide a un administrador autorizado que cambie el límite real. |
| `QuotaExceeded` | Falta almacenamiento disponible en el espacio de trabajo | Libera espacio o aumenta su cuota de almacenamiento antes de otra subida multiparte. |
| 429 XML `SlowDown` | Una regla explícita de solicitudes, transferencias o bytes rechaza la operación | Respeta `Retry-After` si aparece. Reduce transferencias paralelas si el límite es de concurrencia. Las cuotas de bytes exigen un reinicio o un cambio autorizado del límite. |
| 429 JSON **Too many requests** | El acceso inicial alcanzó 600 solicitudes/minuto por usuario o 1.200/minuto por IP | Espera lo indicado en `Retry-After`, consulta/lista con menor frecuencia y escalona clientes con esa identidad o dirección. |

En una solicitud prefirmada, `X-Amz-Expires` debe ser un entero entre 1 y 604.800 segundos. **Request has expired** indica que terminó su vigencia firmada. Genera otra URL: cambiar un parámetro firmado de la consulta invalida la firma.

## Resultado esperado

1. Lista el contenedor exacto del espacio de trabajo o el prefijo permitido. Descubrir el contenedor prueba la visibilidad, no el permiso para subir o eliminar.
2. Descarga un objeto conocido e inocuo en una ruta local nueva y compara el tamaño o el SHA-256 con el original.
3. Si la clave y el rol permiten subir, envía datos de prueba con nombre único a un prefijo autorizado y desechable. Espera HTTP 200, actualiza **Archivos** y descarga el objeto para compararlo.
4. Aborta desde el cliente toda subida multiparte fallida. Cancelarla localmente puede dejar partes incompletas.

La lista devuelve hasta 1.000 entradas por página: el cliente debe seguir los tokens de continuación. Los números de parte multiparte van de 1 a 10.000 y cada parte del protocolo admite hasta 5 GiB. Los límites efectivos de objeto, almacenamiento, credencial y rol pueden ser mucho menores.

## Comprueba los cambios correctos pero inesperados

Subir a una ruta existente de dosya crea una versión nueva del archivo. No es un ID de versión AWS; siguen vigentes el historial y las reglas de retención. Eliminar un objeto admitido lo mueve a la papelera, revoca sus enlaces para compartir y puede devolver 204 aunque ya no exista. La papelera ocupa almacenamiento hasta el vaciado, que es irreversible.

La pasarela no ofrece administración AWS IAM/ACL, reglas de ciclo de vida, replicación, versiones S3 ni Object Lock/retención legal. Escribir configuraciones no admitidas devuelve `NotImplemented`. Si tu herramienta exige esas garantías, cambiar credenciales no hará compatible ese trabajo.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Formulario New API key de dosya: clave de API con protocolo S3, espacio de trabajo fijado, carpetas accesibles, caducidad y condiciones de uso." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Revisa las restricciones de protocolo y espacio de trabajo en la clave a la que pertenece el par S3. Todas siguen vigentes después de verificar la firma. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Contacta con soporte sin exponer credenciales

Si falla incluso un listado mínimo, facilita el cliente y la versión, punto de conexión, región, modo de direccionamiento, ID del contenedor, método, prefijo de objeto, estado HTTP, código/mensaje S3, hora y zona horaria, y si la clave restringe espacio de trabajo o carpeta. Oculta el ID de acceso si tu política lo exige. Nunca envíes la clave secreta, la cabecera `Authorization`, una consulta prefirmada ni la ruta privada completa del objeto.

## Guías relacionadas

- [Conecta S3](/integrations/s3-connect)
- [Restringe los permisos S3](/developers/s3-permissions)
