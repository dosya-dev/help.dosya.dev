---
{
  "articleId": "hc-sftp-connect",
  "locale": "es",
  "revision": 2,
  "title": "Conecta un cliente SFTP",
  "summary": "Configura el servidor, el puerto y la contraseña SFTP. Verifica la clave del servidor SSH y prueba transferencias del espacio de trabajo dentro del límite de la pasarela.",
  "category": "integrations",
  "articleSlug": "sftp-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisión del 14/10/2026: apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/sftp.astro; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/streaming-writer.ts; apps/ftp-server/dosya-sftp.service; apps/api/src/middleware.ts; apps/api/src/middleware.sftp-metering.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts. Conexión y esquema basados en código; sin certificación de cliente real. La huella de la clave del servidor de producción (sftp.dosya.dev puerto 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) se comprobó el 11/12/2026 con ssh-keyscan contra la pasarela de producción y coincide con el archivo de clave de la pasarela. OPEN/CLOSE revisados: los manejadores de escritura empiezan vacíos, CLOSE con cero bytes omite la subida y la pasarela actual no permite reanudación duradera de subidas. Referencias oficiales: https://man.openbsd.org/sftp.1; https://man.openbsd.org/ssh_config.5. Corrección puntual comprobada el 23/10/2026 en apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts y apps/api/src/lib/kv-cache.ts. Se distinguieron los TTL de caché SFTP de la propagación de la caché de autorización API. Se precisaron la latencia configurable de listados y la sustitución de versiones cuando corresponde. La fecha de revisión integral y capturas conservan su alcance original. Sin acciones en producción.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "conexión SFTP",
    "servidor SFTP",
    "credencial SFTP",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 8,
  "sourceHash": "4f6c993d0ef4f90039c09d23ab38269ba18f5e5dd73778ca53b40cc92c361555"
}
---
Conecta a **sftp.dosya.dev**, puerto **2222**, con **SFTP sobre SSH**. El usuario es el correo de tu cuenta de dosya; la contraseña, una clave de API completa. El servicio solo ofrece operaciones con archivos: no es FTP, FTPS ni una consola SSH interactiva.

## Crea credenciales que admita este cliente

En la web, elige el espacio de trabajo y abre **Integraciones → SFTP**. Si aparece **Tu rol no permite usar SFTP.**, pide acceso al propietario o administrador antes de crear el perfil de cliente. SFTP y los permisos para subir, descargar y borrar se deciden por separado en el rol.

Abre **Perfil → Claves API → Crear clave API**. En **¿Para qué sirve?**, identifica este ordenador. Elige **Solo lectura** para listar y descargar, o **Acceso completo** para subir y gestionar. Abre **Restricciones y caducidad → ¿Cuál es su alcance? → Protocolos → Solo los que elija**, marca **SFTP** y elige la fijación de **Espacio de trabajo** adecuada. Genera la clave y guarda el secreto mostrado una vez en privado.

No elijas **Elegir carpeta…** para una credencial SFTP: SFTP rechaza claves limitadas a una carpeta. Sí admite fijarlas a un espacio de trabajo. Una clave **Solo subidas** no permite listar lo necesario para esta conexión. Evita también restricciones de IP: la pasarela se conecta a la API en tu nombre y no permite verificar tu dirección original; la API rechaza claves con IP restringida. Siguen vigentes la caducidad, el horario activo y las restricciones de uso aplicables.

## Configura la conexión

| Ajuste del cliente | Valor de dosya |
| --- | --- |
| Protocolo | SFTP / SSH File Transfer Protocol |
| Servidor | `sftp.dosya.dev` |
| Puerto | `2222` |
| Usuario | Correo de la cuenta propietaria de la clave, con las mismas mayúsculas |
| Autenticación | Contraseña |
| Contraseña | Clave de API `dos_…` completa |
| Directorio inicial | `/` para listar espacios de trabajo |

El servidor admite autenticación por contraseña, no por clave pública SSH. Tu correo no es un nombre de espacio de trabajo; aquí no se inicia sesión con la contraseña de la cuenta. Guarda la clave solo en el almacén privado de credenciales del cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-connect-process-2026-10-14.webp" alt="Conexión SFTP con servidor sftp.dosya.dev, puerto 2222, verificación de la clave del servidor, elección del espacio de trabajo y comparación de bytes de prueba." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa autenticación por contraseña para la clave de API. Elige después el espacio de trabajo antes de transferir una muestra. <a class="workflow-map-full" href="/screenshots/sftp-connect-process-2026-10-14.webp" data-light-href="/screenshots/sftp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-connect-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

En OpenSSH, separa el correo del servidor con la opción de usuario SSH:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

Sustituye el correo de ejemplo por el tuyo. Introduce la clave de API solo cuando se pida la contraseña. No debe aparecer en comandos, scripts ni historial. `-P` elige el puerto SFTP; `-p`, en minúscula, tiene otro significado. Instala el cliente en tu ordenador.

## Comprueba el servidor antes de autenticar

Al conectarte por primera vez, el cliente muestra la huella de la clave del servidor SSH y te pregunta si confías en ella. Esa clave identifica al servidor; la clave de API, a tu cuenta. Publicamos la clave de producción aquí, en el centro de ayuda por HTTPS, y en nuestro documento técnico de seguridad. Ninguno de los dos canales depende de la propia conexión SSH.

| Servidor y puerto | Tipo de clave | Huella |
| --- | --- | --- |
| `sftp.dosya.dev`, puerto `2222` | ED25519 | `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw` |

Antes de aceptar, compara carácter por carácter la huella que muestra tu cliente con este valor. OpenSSH la muestra en este mismo formato `SHA256:`. Para verla antes de conectarte, ejecuta `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. El escaneo solo te dice qué clave te llega por tu red; lo que demuestra la identidad es compararla con el valor publicado.

Si la huella no coincide, no te conectes ni envíes tu clave de API. Escribe a security@dosya.dev con la huella que viste, la hora y la red que usabas. Si algún día cambiamos esta clave, el centro de ayuda y el documento técnico de seguridad lo anunciarán con antelación.

Si aparece **REMOTE HOST IDENTIFICATION HAS CHANGED!**, detente y compara la huella nueva con el valor publicado antes de modificar tu lista de servidores conocidos. No uses `StrictHostKeyChecking=no` como arreglo habitual. La confianza guardada es independiente de la contraseña; renovar la clave de API no resuelve una discrepancia de clave de servidor.

## Pasos: navega y verifica una transferencia

1. Conecta y usa `pwd` y `ls`. En `/`, SFTP lista los espacios de trabajo disponibles para esta clave y rol, sin las colecciones All ni vistas inteligentes de WebDAV.
2. Usa `cd "My Workspace"` con un nombre del listado. También resuelve un slug de espacio de trabajo. Repite `ls` para ver sus carpetas y archivos reales.
3. Entra en una carpeta de destino existente o crea una desechable con `mkdir "sftp-check"` si tienes permiso. No se crean espacios de trabajo desde la raíz SFTP.
4. Sube una muestra local no vacía, con nombre único, mediante `put sample.txt sftp-check-20261014.txt`. Espera al final y la respuesta de cierre. La pasarela confirma la subida al cerrar el archivo; una barra al 100% puede preceder a la finalización en la nube.
5. Comprueba el nombre y el tamaño en **Archivos** de dosya, en el mismo espacio de trabajo y carpeta. Descarga con `get sftp-check-20261014.txt ./sftp-check-downloaded.txt` y compara sus bytes o SHA-256 con el original.
6. Vuelve a conectar y a listar para confirmar la ubicación guardada. Los cambios de otros clientes pueden tardar algo: la caché de directorios dura 10 segundos por defecto; si no se encuentra algo, se vuelve a consultar.

Con solo lectura, valida una muestra remota conocida con `get`. Las descargas admiten lecturas por desplazamiento; a partir de 64 MiB usan intervalos acotados, por lo que la llegada del primer byte y el rendimiento pueden variar. No hay comando de hash ni sesión de consola del servidor: calcula los hashes en el origen local y la copia descargada.

## Resultado esperado

La ruta del espacio de trabajo lista los archivos deseados y la descarga de prueba completada coincide con el original. Una muestra subida aparece como archivo normal en Archivos de dosya solo tras confirmarse en la nube; no es un enlace público para compartir.

## Operaciones admitidas y límites

La pasarela admite listar y consultar atributos, `get`, `put`, `mkdir`, renombrar o mover, `rm` y `rmdir`. Acepta peticiones de atributos `chmod`/`chown` sin cambiar permisos del espacio de trabajo. No admite enlaces simbólicos ni consola o exec SSH. Si el cliente busca una consola, continúa en modo solo SFTP.

La configuración distribuida limita cada subida a **352 MiB (369.098.752 bytes)**. El despliegue puede fijar un máximo menor; el error indica el valor activo en MB. Es independiente del almacenamiento total del plan. Las políticas de tamaño y extensión del espacio de trabajo, el espacio disponible y los límites de uso explícitos de credencial o rol pueden rechazar archivos menores. SFTP admite cuentas gratuitas y de pago. No aplica los límites de solicitudes o concurrencia del plan, pero sí la transferencia de salida diaria y los límites explícitos. Empieza con una transferencia y reduce la concurrencia si el servicio limita el ritmo.

Las subidas se guardan en memoria de la sesión SFTP hasta CLOSE; si están vacías, no crean archivo. Una subida interrumpida no se puede reanudar de forma duradera. **No uses Resume ni Append en subidas, ni `reput` ni `put -a`**: al abrir para escribir, el servidor no carga el prefijo anterior. Reinicia toda la subida desde cero, preferiblemente con un nombre nuevo.

Subir un archivo completo a un nombre existente pasa su ID a la subida con versiones de dosya. Puede sustituir los bytes actuales y añadir una versión. El historial tiene 10 por defecto, salvo otra configuración, y está sujeto a retención y depuración. Conserva originales independientes antes. `rm` y borrar carpetas cambian la nube: envían elementos aptos a la papelera y revocan sus enlaces para compartir. La retención es de siete días para propietarios gratuitos y 30 para otros planes; el borrado definitivo es irreversible. Restaurar contenido no reactiva la URL revocada.

## Diagnostica rechazos

| Mensaje o estado | Acción |
| --- | --- |
| Falla la autenticación por contraseña | Revisa mayúsculas del correo, clave de API completa, protocolo SFTP, espacio de trabajo fijado, caducidad y límites de carpeta o IP. Repetir intentos de credenciales puede causar un bloqueo temporal de IP. |
| **Tu rol no permite usar SFTP.** | Pide acceso al espacio de trabajo; cambiar de cliente no evita el control de rol. |
| **access to that workspace is not permitted for this credential** (estado SFTP 3) | Verifica pertenencia y permiso SFTP del rol. |
| **no such file or directory** (estado 2) | Revisa nombre y ruta del espacio de trabajo. Lo que no puedes ver puede parecer ausente. |
| **the parent directory does not exist or is not writable by this credential** | Entra en un espacio de trabajo o carpeta existente y confirma permisos para crear y subir. |
| **write past the 352 MB per-file limit** (u otro valor activo) | Usa la web u otro protocolo adecuado para archivos mayores. No dividas desplazamientos para evitar el límite. |
| **close failed: API 403 …** o **close failed: API 429 (rate limited - back off and retry) …** | Revisa permisos y políticas o espera. WRITE correcto no prueba que CLOSE confirmase la subida. |
| **access to this workspace was revoked while the upload was in flight** | La confirmación final fue rechazada. Contacta con el propietario en vez de reanudar la escritura parcial. |

SFTP convierte errores API 403 en permiso denegado, 404 en archivo ausente y otros en estado 4. El cliente puede mostrar solo esos nombres genéricos. El detalle del servidor se limita a 180 caracteres y oculta secretos con formato de clave. Anota la operación, el error y la hora sin exponer credenciales.

## Desconecta y revoca

Usa `bye` o desconecta el cliente. Borra aparte las credenciales guardadas y revoca la clave dedicada en **Perfil → Claves API** cuando deba acabar el acceso. Las cachés de inicio de sesión correcto y permisos de rol SFTP duran hasta 60 segundos cada una. La autorización API tiene cachés separadas: 60 segundos no garantizan la revocación total. Tras propagarse la invalidación, vuelve a conectar y verifica que la acción necesaria se rechaza. Una conexión abierta no prueba que la clave revocada aún pueda confirmar operaciones. Revocar credenciales no borra los archivos existentes del espacio de trabajo.

## Guías relacionadas

- [Recupera una transferencia SFTP interrumpida](/integrations/sftp-resume-transfer)
- [Configura claves de API y restricciones](/developers/api-key)
