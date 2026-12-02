---
{
  "articleId": "hc-webdav-connect",
  "locale": "es",
  "revision": 2,
  "title": "Conecta dosya por WebDAV",
  "summary": "Configura el WebDAV de dosya en Cyberduck con una clave de API y la ruta del espacio de trabajo, con capturas verificadas. Comprueba los bytes y los límites de acceso, transferencia y recuperación.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisado el 2026-10-14 frente a implementación y pruebas locales. El 2026-10-11 se verificaron la creación de claves en la web actual y Cyberduck nativo 9.5.4 en macOS frente a API/D1/R2 aislados del código actual mediante HTTPS local. Una clave de Acceso completo, limitada a WebDAV y a un espacio de trabajo, listó las seis colecciones, creó una carpeta, subió una muestra de 58 bytes a All y la descargó con el cliente nativo. Las descargas API/nube y nativa coincidieron con los bytes originales. Se verificaron rechazos de escritura en raíz y vistas, clave inválida y exclusión REST. Cuatro suites existentes de integración superaron 37 pruebas sin reintentos de métodos, acceso por rol, referencias de carpeta y montajes con nombre. Se aceptó el certificado local conocido en cada conexión sin instalar confianza permanente; no se certificó el comportamiento de certificados de producción. Finder, Windows Explorer, montajes Linux, otras versiones, montajes nativos de solo lectura o con carpeta de referencia y producción siguen sin verificar. Todas las capturas usan cuentas de ejemplo y controles reales. Se revisaron imagen y textos repetidos frente a las instrucciones de la guía y el tema de captura existentes; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes. Revisión adicional del código actual: src/pages/developer/webdav.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/cron/src/index.ts. Referencia oficial: https://docs.cyberduck.io/protocols/webdav/. Comandos externos derivados de fuentes y comprobados con casos locales temporales donde se indica; sin credenciales de producción ni escrituras remotas. Las capturas mantienen su alcance de verificación original. Pruebas de restauración/revocación de enlaces: apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/repo/repo-d1/files.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/lib/webdav/views.ts.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-version-history",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "conexión WebDAV",
    "cliente Cyberduck",
    "conectar almacenamiento",
    "clave de API",
    "carpeta All",
    "unidad de red",
    "dirección del espacio de trabajo"
  ],
  "sourceRevision": 5,
  "sourceHash": "3304b7fdaac2aa1703ac29addb36c49dc4a255cfe354aaf9f1f9e95d674ff7e5"
}
---
Abre **Integraciones → WebDAV** en el espacio de trabajo previsto y copia su dirección. Conecta por **WebDAV over HTTPS**, con tu correo como usuario y la clave de API `dos_…` completa como contraseña. En una conexión normal, abre **All** antes de subir: las demás colecciones de la raíz son vistas de solo lectura.

## Antes de empezar

- Inicia sesión en dosya y elige el espacio de trabajo al que quieras acceder. Tu rol debe permitir WebDAV y las operaciones de archivos previstas.
- Usa un cliente WebDAV con HTTPS y autenticación de usuario/contraseña. Esta guía usa Cyberduck en macOS; los campos de otro cliente pueden llamarse de otra forma.
- Decide si solo necesitas listar y descargar o también subir y gestionar archivos. Dedica una clave a este cliente para poder sustituirla o revocarla por separado.
- Prepara un archivo de prueba sin importancia y con nombre único para la primera transferencia. Conserva el original local mientras compruebas el destino.
- La conexión es para archivos normales del espacio de trabajo. Vault tiene su propio flujo y no se expone por WebDAV.

## Pasos: crea la clave del cliente

1. **Abre Perfil → Claves API.** Elige **Crear clave API**. Escribe en **¿Para qué sirve?** una etiqueta reconocible, como el cliente y el ordenador.
2. **Elige ¿Qué puede hacer?** Selecciona **Solo lectura** para listar y descargar. La prueba de subida necesita **Acceso completo**, que también permite mover y eliminar dentro del alcance de tu cuenta. **Solo subidas** no puede listar carpetas, así que no sirve para explorar.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Formulario Crear clave API con una etiqueta de cliente WebDAV de ejemplo y permisos Solo lectura, Solo subidas y Acceso completo." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Elige el permiso para la tarea. Esta muestra usa <strong>Acceso completo</strong> para probar una subida; <strong>Solo lectura</strong> basta para listar y descargar. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

3. **Limita protocolos y espacio de trabajo.** Abre **Restricciones y caducidad**. En **¿Cuál es su alcance? → Protocolos**, selecciona **Solo los que elija** y marca **WebDAV**. Elige el **Espacio de trabajo** previsto. Revisa los límites de caducidad, dirección, horario o uso que fijes: también se aplican en el cliente.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="Restricciones de clave de API con Solo los que elija, WebDAV marcado y el espacio de trabajo de ejemplo seleccionado." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Esta clave de ejemplo permite <strong>WebDAV</strong> en un espacio de trabajo. La restricción de protocolo y la de espacio de trabajo son opciones independientes. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

4. **Genérala y guárdala en privado.** Revisa el resumen y elige **Generar clave**. Copia la clave completa del diálogo de resultado antes de pulsar **Listo**: solo se muestra una vez. La etiqueta y el prefijo que ves en la lista no sirven para autenticar el cliente. Consulta [Gestión de claves de API](/developers/api-key) para ver el flujo completo.

## Pasos: conecta al espacio de trabajo

1. **Copia la dirección del espacio de trabajo.** Vuelve a **Integraciones → WebDAV** y copia la URL de **Punto de conexión y credenciales**. Incluye toda la ruta y la barra final. El ID determina el espacio de trabajo; el segmento con el nombre pone la etiqueta de la conexión. Conserva los espacios codificados como `%20` al copiar la URL.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="Página WebDAV de dosya con el punto de conexión del espacio de trabajo de ejemplo y las instrucciones de autenticación con correo y clave de API." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Copia la dirección del <strong>espacio de trabajo seleccionado</strong>. El correo de tu cuenta es el usuario; tu clave de API, la contraseña. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

2. **Abre el diálogo de conexión.** En Cyberduck, elige **Open Connection** y **WebDAV (HTTPS)**. Si tu versión lo llama **WebDAV (HTTP/SSL)**, esa es su opción segura. La [documentación WebDAV de Cyberduck](https://docs.cyberduck.io/protocols/webdav/) explica la autenticación HTTPS.
3. **Introduce dirección y credenciales.** Si el cliente acepta una URL completa, pégala. Si separa los ajustes, usa los campos siguientes. En Cyberduck, la ruta va en **Path**, por separado de **Server**.

| Campo | Qué introducir |
| --- | --- |
| Protocol | WebDAV over HTTPS |
| Server | `api.dosya.dev` |
| Port | `443` |
| Path | Todo lo que sigue al servidor en la URL copiada, incluido `/webdav/mount/…/` |
| Username | El correo de la cuenta propietaria de la clave de API |
| Password | La clave de API `dos_…` completa |

Deja **Anonymous Login** desactivado. Usa la clave de API como contraseña, no la de cuenta ni la de un enlace para compartir. Guarda la credencial en el almacenamiento privado del cliente solo si es adecuado para este ordenador.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Diálogo de conexión WebDAV HTTPS de Cyberduck con Server, Port, Username, Password oculto y Path por separado." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>El diálogo nativo separa <strong>Server</strong> de <strong>Path</strong>. Esta captura usa un servidor local de ejemplo; para tu dirección de dosya, usa <strong>api.dosya.dev</strong>, el puerto <strong>443</strong> y la ruta copiada. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

4. **Conecta e inspecciona el resultado.** Pulsa **Connect** e introduce el mismo correo y la misma clave de API si aparece otro diálogo de acceso. Una conexión normal al espacio de trabajo muestra en la raíz **All**, **Documents**, **Videos**, **Images**, **Shared** y **Deleted**. Abre **All** para explorar el árbol real de carpetas y elegir el destino de subida.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Cyberduck nativo, ya conectado, muestra All, Deleted, Documents, Images, Shared y Videos en la raíz del espacio de trabajo de ejemplo." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>La raíz de una conexión normal lista seis colecciones. Abre <strong>All</strong> para ir al árbol de carpetas en el que se puede escribir; las otras cinco colecciones son vistas de solo lectura. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: verifica una transferencia de prueba

1. **Elige el destino en All.** Usa **All** para la raíz normal del espacio de trabajo o abre dentro la carpeta prevista. Puedes crear una carpeta de prueba si la clave y el rol lo permiten. La raíz de conexión y las cinco vistas no son destinos de subida.
2. **Sube la muestra.** En Cyberduck, usa **File → Upload…** y elige tu muestra local de nombre único. Espera a que termine. Evita sobrescribir nombres existentes en esta primera comprobación.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck en All con la muestra subida webdav-upload-check.txt, sus 58 bytes y una carpeta WebDAV checks aparte." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>La muestra subida aparece en la raíz de <strong>All</strong> como <strong>webdav-upload-check.txt</strong>, con su tamaño de 58 bytes junto al nombre del archivo. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

3. **Verifica en dosya.** Abre **Archivos** en el mismo espacio de trabajo y carpeta. Actualiza el listado si hace falta y confirma nombre y tamaño de la muestra. La colección **All** de WebDAV es el árbol normal del espacio de trabajo, no una carpeta adicional que debas buscar en la web.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="Archivos de dosya con la misma muestra webdav-upload-check.txt subida mediante el cliente WebDAV nativo." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Revisa el <strong>mismo espacio de trabajo y destino</strong> en la página Archivos de dosya. Esta muestra se subió a la raíz normal del espacio de trabajo mediante la colección All de WebDAV. <a href="/screenshots/webdav-destination-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

4. **Comprueba una copia descargada.** Descarga la muestra con el cliente a otra ubicación local y abre tu copia. Confirma que es el archivo previsto antes de usar la conexión para otros trabajos.

## Resultado esperado

El cliente muestra las carpetas previstas del espacio de trabajo. Con los permisos necesarios, la muestra aparece en el árbol **All** del cliente y en **Archivos** de dosya. La copia descargada coincide con el original.

Desconectar el cliente finaliza esa conexión; no elimina archivos de la nube ni revoca la clave. Reconecta con la dirección y credencial guardadas cuando haga falta. WebDAV por sí solo no empareja carpetas para sincronización de escritorio ni garantiza copias sin conexión. Consulta [Sincronización de carpetas de escritorio](/desktop/sync-folder) si ese es tu objetivo.

## Claves limitadas a carpetas y otros límites

Si seleccionas **Elegir carpeta…** al crear una clave limitada a un espacio de trabajo, esa carpeta pasa a ser la raíz de conexión. Su contenido aparece directamente: no hay **All** ni vistas normales. Usa la dirección de montaje copiada del espacio de trabajo; no añadas el nombre de la carpeta de referencia como si estuviera por encima de la nueva raíz. Las claves con carpeta de referencia funcionan por WebDAV y la pasarela S3; la API REST y SFTP las rechazan. Si envías la carpeta de referencia a la papelera, la conexión deja de funcionar hasta que la restaures.

Los permisos de la clave no conceden más que los del rol del espacio de trabajo. Iniciar sesión no garantiza poder subir, crear carpetas, mover o eliminar. También se aplican la caducidad, los protocolos, las direcciones permitidas, el horario activo, los límites de uso y el almacenamiento del espacio de trabajo.

La guía anterior es para Cyberduck. Los montajes de Finder o Explorer usan otros controles y comportamientos propios. Consulta el [tutorial de montaje WebDAV](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) y la [referencia del protocolo](https://dosya.dev/developer/webdav/) para esas opciones.


## Transferencias y límites de recuperación

Un PUT de WebDAV completado que crea un archivo nuevo devuelve **201**; sobrescribir la misma ruta devuelve **204** y crea una versión de archivo en dosya. Ambos llevan ETag. Una colisión de nombre no es una simple comprobación de duplicados: confirma el destino antes de autorizar la sobrescritura. El historial guarda por defecto 10 versiones salvo que los ajustes del espacio de trabajo fijen otro máximo. Si el propietario tiene un plan gratuito, las versiones antiguas se depuran tras siete días de conservación. Tener una copia solo en el historial no equivale a una copia de seguridad independiente y permanente.

Las subidas WebDAV necesitan **Content-Length**. Si falta la longitud, devuelven **411** con **Content-Length header is required**; si la longitud del cuerpo no coincide, 400. La carpeta superior debe existir o PUT devuelve **409 Parent folder does not exist**. Se aplican la política de extensiones, el tamaño máximo de archivo y la cuota de almacenamiento del espacio de trabajo, junto con los límites explícitos de bytes de clave/rol; un rechazo por tamaño puede ser 413, y por almacenamiento insuficiente, 507. Esas cifras dependen de tu política actual. Aparte, una sola subida WebDAV no puede superar unos 100 MB, sea cual sea tu plan; envía los archivos más grandes con la aplicación web o el [punto de conexión S3](/integrations/s3-connect).

GET admite un rango de bytes con **206** y **Content-Range**; uno inválido produce **416**. dosya comprueba los permisos de acceso y descarga y los bloqueos antes de devolver bytes. Cada flujo puede ocupar una transferencia simultánea y consumir cuota diaria de salida; HEAD o un 304 sin cuerpo no cuentan como descarga. Si el cliente abre varios flujos de rangos para un archivo, reducir solo el número de archivos simultáneos quizá no reduzca los flujos simultáneos. Reduce las transferencias y los rangos paralelos si un límite explícito los rechaza.

Los planes gratuitos y de pago admiten WebDAV. WebDAV no aplica máximos de solicitudes ni de simultaneidad por plan, pero sí los límites explícitos de clave/rol y la cuota diaria de transferencia de salida del plan. Hay límites independientes de **600 solicitudes/minuto por usuario** y **1.200 por IP**. Un 429 puede incluir **Retry-After**: respeta ese plazo antes de reintentar y no reconectes en bucle. Autenticarte no te exime de las condiciones de horario o dirección.

Eliminar desde un cliente de acceso completo actúa en la nube: archivos y ramas de carpetas aptos van a la papelera y se revocan sus enlaces para compartir. Puede que tu rol solo permita eliminar tus propios archivos; una carpeta con varios propietarios puede rechazarse. Los bytes en la papelera consumen almacenamiento hasta la depuración definitiva. Según el plan vigente del propietario, la papelera se vacía automáticamente a los siete días (plan gratuito) o a los 30 (otros planes), mediante una tarea programada una vez vencido el plazo. La depuración es irreversible y restaurar no recupera la URL revocada. La vista **Deleted** de WebDAV es de solo lectura. Usa los controles de papelera de dosya para restaurar o eliminar definitivamente.

## Rechazos de conexión exactos

| Estado y respuesta | Qué revisar |
| --- | --- |
| 401 **Unauthorized**, con `WWW-Authenticate: Basic realm="dosya.dev"` | Basic ausente/mal formado, correo del propietario incorrecto, clave inválida/caducada/revocada o clave de sitio WordPress. El correo ignora mayúsculas; la contraseña completa debe empezar por `dos_`. |
| 500 **Internal Server Error** al autenticar | Una caída del almacén de credenciales no es una contraseña errónea. Espera antes de sustituir una clave válida. |
| 403 **This API key is not permitted to use WebDAV** | Los protocolos elegidos excluyen WebDAV. |
| 403 **This API key is pinned to a different workspace** | El espacio de trabajo del montaje difiere del fijado en la clave. |
| 403 **Not a member of this workspace** | Además de la clave, debes ser miembro. |
| 403 **This API key is anchored outside your permitted folder** | No se pueden combinar la raíz de la clave y la restricción más estrecha del miembro. |
| 403 **This API key's anchor folder is no longer available** | La carpeta se eliminó o envió a la papelera. Restaura la referencia permitida o crea otra clave con el ámbito correcto. |
| 403 **This role is not permitted to use WebDAV** | Pide acceso WebDAV al propietario/administrador. |
| 403 **API key scope 'read' cannot upload files** | Mantén la clave en solo lectura o crea otro cliente de subida con el ámbito adecuado. |
| 423 **Locked** | El archivo o su antecesor/destino está bloqueado. Resuélvelo en dosya en vez de reintentar sobrescribir. |

Se comprueban ruta/configuración y límite por IP; después, autenticación, protocolo, condiciones/uso de clave, límite por usuario, espacio de trabajo/pertenencia/referencia y rol, antes de permisos de archivos por método. Corregir un error puede revelar otra restricción válida. Los recursos ocultos y sus descendientes aparecen como ausentes para quien no puede verlos. Adivinar la ruta no amplía el montaje.

## Resolución de problemas

**El cliente pide la contraseña repetidamente o indica Unauthorized.** Usa el correo del propietario de la clave y la clave de API completa. Revisa su caducidad o revocación: una etiqueta o prefijo no basta. Sustituye una clave perdida en Perfil → Claves API, actualiza el cliente y revoca la antigua según corresponda.

**El cliente indica Forbidden.** Revisa **Permiso**, **Protocolos** y **Alcance** de la clave y confirma que tu rol permite WebDAV. Una clave limitada a un espacio de trabajo no conecta con otro. Las restricciones de dirección y horario también pueden rechazar credenciales válidas. Si debe cambiar el rol, pídelo al propietario o administrador.

**Puedes listar, pero no subir.** En una conexión normal, usa **All** o una carpeta dentro. **Documents**, **Videos**, **Images**, **Shared** y **Deleted** son vistas de solo lectura. Revisa si la clave es Solo lectura, tu rol permite subir y el destino está bloqueado o ha alcanzado algún límite. Si falta la carpeta superior, créala antes.

**Solo aparecen los hijos de una carpeta, sin All.** Revisa si la clave o tu pertenencia al espacio de trabajo están limitadas a una carpeta. Esa carpeta es la raíz de conexión: es normal que no aparezca dentro de su propio listado.

**No se encuentra el servidor o espacio de trabajo.** Copia la dirección actual de la página de integración del espacio de trabajo previsto. Conserva ID y ruta completa: no uses solo el servidor ni adivines el nombre. Si indica mantenimiento temporal o límite de solicitudes, espera el plazo de reintento.

**El cliente muestra un aviso de certificado.** Detente y comprueba la dirección HTTPS copiada y el servidor previsto. No ignores un aviso de causa desconocida para conectar a producción. Anota el mensaje para enviárselo al soporte por un canal privado.

**El cliente parece funcionar, pero falta el destino.** Revisa espacio de trabajo y carpeta activos en ambas interfaces, actualiza los listados e inspecciona el resultado de transferencia del cliente. Comprueba el destino real y la copia descargada; no te fíes solo del mensaje de conexión o de finalización.

Si persiste, escribe al [soporte privado](https://app.dosya.dev/support) indicando el cliente y su versión, el protocolo, la operación y el error. En las capturas que compartas, oculta la clave de API, el campo de contraseña, las cabeceras de autorización y los nombres de archivos privados.

## Preguntas frecuentes

### ¿Uso mi contraseña de cuenta de dosya?

No. Usa tu correo de cuenta como usuario y la clave de API completa como contraseña. La clave debe permitir WebDAV.

### ¿Puedo subir a Documents o Images?

En una conexión normal al espacio de trabajo, esas colecciones de la raíz son vistas de solo lectura. Sube a **All** o a una carpeta dentro de ella.

### ¿Puedo limitar el cliente a una carpeta?

Sí. Elige espacio de trabajo y carpeta al crear la clave. La carpeta pasa a ser la raíz de conexión y no aparecen las colecciones del espacio de trabajo completo.

### ¿Conecta con mi Vault?

No. WebDAV expone los archivos normales del espacio de trabajo. Para Vault, usa el flujo de Vault de dosya.

## Guías relacionadas

- [Gestión de claves de API](/developers/api-key)
- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Restaura una versión anterior](/files/version-history)
- [Referencia del protocolo WebDAV](https://dosya.dev/developer/webdav/)
- [Qué es WebDAV y cuándo usarlo](https://dosya.dev/blog/what-is-webdav/)
