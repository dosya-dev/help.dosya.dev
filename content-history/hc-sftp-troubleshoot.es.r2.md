---
{
  "articleId": "hc-sftp-troubleshoot",
  "locale": "es",
  "revision": 2,
  "title": "Resuelve problemas de conexión o transferencia SFTP con dosya",
  "summary": "Resuelve fallos SFTP: clave del servidor SSH, contraseña, restricciones, rol, ruta, cierre de subida, tamaño, cuota, límite de solicitudes y transferencias cortadas.",
  "category": "troubleshooting",
  "articleSlug": "sftp",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado el 2026-10-14: apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/sftp.ban.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/finalize-session.ts. No se verificó una sesión SFTP real. La huella de la clave del servidor de producción (sftp.dosya.dev puerto 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) se comprobó el 2026-12-11 con ssh-keyscan contra la pasarela de producción y coincide con el archivo de clave de la pasarela. Corrección puntual contrastada el 2026-10-23 con apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts y apps/api/src/lib/kv-cache.ts. Se distinguieron los TTL de caché SFTP de la propagación de cachés de autorización API. Se matizaron el retraso configurable de listados y la sustitución de versiones donde correspondía. La fecha de revisión completa y las capturas conservan su alcance original. No se actuó en producción.",
  "related": [
    "hc-sftp-connect",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "fallo de autenticación SFTP de dosya",
    "permiso denegado en SFTP",
    "fallo de cierre SFTP",
    "cambio de clave del servidor SFTP"
  ],
  "sourceRevision": 8,
  "sourceHash": "83819bc888d84ecf9b8898534a576f812ea5c53b6d481f345312173912ea663d"
}
---
Identifica si falla antes de autenticar, al listar un espacio de trabajo, durante la transferencia de bytes o al cerrar el archivo en el servidor. dosya confirma la subida SFTP en **CLOSE**. Que la barra del cliente llegue al 100 % no prueba que se haya aceptado el archivo en la nube.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-workflow-map-2026-10-14.webp" alt="Recuperación SFTP: verificación del servidor SSH y contraseña, listado del espacio de trabajo, transferencia de prueba, respuesta CLOSE y comprobación del archivo en la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un listado prueba el inicio de sesión y el acceso a la ruta. La muestra subida solo está completa si CLOSE se acepta y sus bytes descargados de la nube coinciden. <a class="workflow-map-full" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

| Ajuste | Valor de dosya |
| --- | --- |
| Protocolo | SFTP / SSH File Transfer Protocol |
| Servidor | `sftp.dosya.dev` |
| Puerto | `2222` |
| Usuario | Correo de la cuenta del propietario de la clave de API, con las mismas mayúsculas |
| Autenticación | Contraseña |
| Contraseña | Clave de API `dos_…` completa |
| Directorio inicial | `/` |

La pasarela no acepta la contraseña de cuenta de dosya, tokens OAuth/MCP, claves públicas SSH, FTP ni FTPS. No ofrece un intérprete de comandos interactivo. En OpenSSH, `-P 2222` en mayúscula elige el puerto. `-p` en minúscula tiene otro significado.

Crea una clave exclusiva en **Perfil → Claves API**. Debe permitir **SFTP**, fijarse a un espacio de trabajo accesible si está restringida y usar **Solo lectura** para listar/descargar o **Acceso completo** para escribir. Una clave **Solo subidas** no puede listar, algo necesario para casi todos los clientes SFTP. La pasarela rechaza claves ancladas a carpetas y restricciones de IP permitidas. Fija un espacio de trabajo. Siguen aplicándose la caducidad, el horario y las restricciones de uso explícitas.

## Comprueba la identidad del servidor aparte de la contraseña

En la primera conexión, compara el nombre del servidor, el puerto, el tipo de clave y la huella con el valor que publicamos: `sftp.dosya.dev` en el puerto `2222`, ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Comprueba que coincide carácter por carácter antes de aceptar. Si no coincide, no te conectes ni envíes la clave de API; escribe a security@dosya.dev con la huella que viste, la hora y la red que usabas.

Si el cliente muestra **REMOTE HOST IDENTIFICATION HAS CHANGED!**, detente. Compara la huella nueva con el valor publicado antes de modificar `known_hosts`. Anunciamos con antelación cualquier cambio de clave en el centro de ayuda y en el documento técnico de seguridad. Sustituir la clave de API no corrige una clave del servidor distinta. Desactivar su comprobación elimina la protección del aviso.

## Corrige fallos de autenticación

Revisa el correo exacto, la clave completa, el protocolo SFTP, el espacio de trabajo fijado y la caducidad. Cinco contraseñas incorrectas desde una misma dirección de origen durante el periodo de seguimiento pueden bloquearla 15 minutos. Deja de probar al azar, corrige la credencial y espera a que caduque el bloqueo antes de reintentar una vez.

Por defecto, el servidor cierra a los 30 segundos una conexión sin autenticar. Un fallo temporal de verificación API no cuenta como contraseña errónea. Anota la hora del cliente y reintenta una vez antes de sustituir una clave que sabes que funciona.

Las cachés SFTP de acceso correcto y de permisos del rol duran hasta 60 segundos cada una. La autorización API tiene cachés propias. Ese plazo no garantiza una revocación total. Tras revocar una clave o cambiar un rol, espera a que se propague la invalidación y verifica el rechazo con una conexión nueva y una operación inocua. Un canal abierto no prueba que una operación posterior pueda confirmarse.

## Interpreta mensajes de rutas y permisos

- **Tu rol no permite usar SFTP.** indica que al rol activo le falta `access_sftp`. Pide a un propietario/administrador que cambie ese rol.
- **access to that workspace is not permitted for this credential** (estado 3): pertenencia, espacio fijado o rol no permiten esa ruta.
- **no such file or directory** (estado 2): nombre mal escrito o recurso oculto para esa credencial. Vuelve a `/` y usa un nombre o slug de espacio de trabajo devuelto allí.
- **the parent directory does not exist or is not writable by this credential**: necesitas un destino existente y permiso de creación/subida.
- **this server supports open for reading or writing, not append or read-write**: el cliente eligió un modo de añadir/reanudar no admitido.

La raíz lista espacios de trabajo permitidos. No tiene la colección WebDAV **All**. No puedes crear espacios por SFTP. `chmod` y `chown` se aceptan sin cambiar permisos de dosya. No se admiten enlaces simbólicos.

## Diagnostica la finalización de la subida

El máximo desplegado actual es **352 MiB (369.098.752 bytes)** por subida SFTP. Un despliegue puede anunciar un valor menor. La política de archivos del espacio de trabajo, el almacenamiento disponible y los límites de clave o rol pueden rechazar archivos más pequeños.

| Resultado | Acción |
| --- | --- |
| **write past the 352 MB per-file limit** (u otro valor mostrado) | Usa un método de subida de dosya adecuado para el archivo completo. Cambiar el desplazamiento de escritura no elude el máximo. |
| **close failed: API 403 …** | Lee el motivo adjunto de permiso/política. Que WRITE funcione no confirma el guardado en la nube. |
| **close failed: API 429 (rate limited - back off and retry) …** | Detén transferencias paralelas, espera y reintenta el archivo entero cuando quede cuota o un hueco disponible. |
| **access to this workspace was revoked while the upload was in flight** | Recupera una pertenencia/rol autorizados o elige otro destino permitido. No reanudes el identificador parcial. |
| `SSH_FX_FAILURE` genérico | Guarda la operación y el mensaje acotado del servidor. API 403 equivale a permiso denegado, 404 a archivo inexistente y otros fallos a estado 4. |

La subida se almacena temporalmente en la sesión SFTP y se guarda al cerrar. Una subida vacía no crea ningún archivo. Si se interrumpe, no hay reanudación persistente en el servidor. Evita **Resume**, **Append**, `reput` y `put -a`. Reinicia desde cero, mejor con un nombre nuevo de prueba: reabrir no carga los bytes anteriores.

Sustituir una ruta existente puede añadir una versión de archivo y cambiar los bytes actuales. `rm` y eliminar carpetas llevan contenido apto a la papelera y revocan enlaces para compartir asociados. La retención es de siete días para propietarios con plan gratuito y 30 para otros planes. Vaciarla definitivamente es irreversible.

## Resultado esperado

1. Conecta y ejecuta `pwd` y `ls` en `/`.
2. Entra en el espacio de trabajo con el nombre devuelto y lista una carpeta existente.
3. Descarga un archivo conocido e inocuo y compara sus bytes en local.
4. Si tienes permiso, sube una muestra no vacía de nombre único y espera el resultado final del cierre.
5. Actualiza **Archivos** en dosya, compara el nombre y el tamaño y descarga la copia en la nube para comprobar su SHA-256.

Los cambios hechos por otro protocolo pueden tardar en aparecer hasta que caduque la caché de directorios configurada: 10 segundos por defecto. Espera el intervalo aplicable y vuelve a listar antes de avisar de datos desactualizados.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Diálogo de restricciones de claves de API: permiso SFTP, espacio de trabajo fijado, ámbito, caducidad y restricciones de carpeta o IP incompatibles." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Revisa la clave exacta usada como contraseña SFTP. Aunque sea válida, puede rechazarse por su ámbito o sus restricciones de alcance. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Facilita a soporte estos datos: cliente/versión, servidor y puerto, operación, espacio de trabajo/ruta sin nombres privados, estado/mensaje, tamaño del archivo, fecha con hora y zona horaria, y si falló el inicio de sesión, WRITE o CLOSE. Nunca adjuntes la clave de API, contenido del campo de contraseña ni bytes privados.

## Guías relacionadas

- [Conecta SFTP](/integrations/sftp-connect)
- [Revoca una clave](/developers/revoke-api-key)
