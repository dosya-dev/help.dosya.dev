---
{
  "articleId": "hc-webdav-cyberduck",
  "locale": "es",
  "revision": 1,
  "title": "Conecta Cyberduck por WebDAV",
  "summary": "Guarda un marcador HTTPS de Cyberduck con los campos exactos del montaje de dosya. Elige All o una carpeta de referencia y verifica ambas direcciones de transferencia.",
  "category": "integrations",
  "articleSlug": "webdav-cyberduck",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado frente a apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts; src/pages/developer/cyberduck.astro. Las imágenes nativas y la prueba de Cyberduck de 58 bytes conservan la verificación en macOS con código aislado del 11/10/2026 de hc-webdav-connect. Sin nueva verificación de producción ni de cliente Windows. Referencias oficiales: https://docs.cyberduck.io/protocols/webdav/; https://docs.cyberduck.io/cyberduck/bookmarks/; https://docs.cyberduck.io/cyberduck/connection/.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "conexión WebDAV con Cyberduck",
    "flujos de clientes de protocolo",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "cce7d7c0ad43b1f8086646ee30ba14583d911df9fd3f757da92ba08b69290e8f"
}
---
Para conectar Cyberduck al almacenamiento de dosya, guarda un marcador **WebDAV HTTPS** con la dirección de **Integraciones → WebDAV**. Usa tu correo de dosya y una clave de API. Un montaje normal abre una lista de colecciones. **All** es el árbol de carpetas que admite escritura.

## Prepara la clave y la dirección

Elige el espacio de trabajo de destino en la web de dosya antes de abrir **Integraciones → WebDAV**. Copia la dirección completa de **Punto de conexión y credenciales**, incluida la ruta `/webdav/mount/…/` y la barra final. El ID identifica el almacenamiento. El segmento final da nombre al montaje. Una URL para compartir no es un punto de conexión WebDAV.

En **Perfil → Claves API → Crear clave API**, pon un nombre reconocible a la conexión de Cyberduck de este ordenador en **¿Para qué sirve?**. Elige **Solo lectura** para explorar o descargar, o **Acceso completo** para probar la subida. **Solo subidas** no permite listar carpetas. En **Restricciones y caducidad → ¿Cuál es su alcance? → Protocolos**, elige **Solo los que elija**, marca **WebDAV** y fija **Espacio de trabajo** al previsto. Pulsa **Generar clave** y copia el secreto `dos_…` completo antes de **Listo**. El prefijo guardado no basta y no puedes volver a ver el secreto.

Tu rol debe permitir WebDAV y cada acción de archivo solicitada. Una clave de Acceso completo no amplía los permisos de un lector en el espacio de trabajo. Revisa caducidad, direcciones permitidas, horario y límites de uso antes de guardar el marcador.

<figure class="help-screenshot"><a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="WebDAV de dosya con montaje de ejemplo del espacio de trabajo y ayuda de credenciales de correo y clave de API." width="1160" height="850" loading="lazy" decoding="async" /></a><figcaption>La ruta de montaje copiada pertenece al espacio de trabajo elegido. Consérvala al repartir la dirección entre los campos de Cyberduck. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: crea el marcador de Cyberduck

1. Abre **Bookmarks** en Cyberduck y usa **Bookmark → New Bookmark**. Elige el protocolo seguro **WebDAV (HTTPS)**. **WebDAV (HTTP/SSL)** también significa HTTPS en otras versiones. No elijas HTTP sin cifrar, FTP ni SFTP para esta dirección.
2. Pon en **Nickname** un nombre que identifique espacio de trabajo y ordenador. Introduce estos valores, con **Path** separado de **Server**.

| Campo del marcador | Valor |
| --- | --- |
| Server | `api.dosya.dev` |
| Port | `443` |
| Username | Correo de dosya del propietario de la clave |
| Password, cuando se solicite | Secreto completo de la clave de API |
| Path | Toda la ruta tras el servidor en el punto de conexión copiado |
| Anonymous Login | Off |

3. Conserva caracteres codificados y etiqueta del espacio de trabajo en la ruta. Si la versión admite la URL completa, comprueba Server y Path resultantes antes de conectar. No pongas la clave en la URL ni el nombre del marcador.
4. Cierra el editor y abre el marcador. Introduce la clave de API como contraseña. Guarda la credencial solo en un ordenador cuya cuenta de usuario sea de confianza. Cyberduck la guarda en macOS Keychain o Windows Credential Manager. Borrar el marcador no equivale a revocar el secreto.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Diálogo nativo de conexión de Cyberduck con servidor HTTPS, puerto, usuario y ruta separados. La contraseña está oculta." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>El diálogo verificado usó un transporte local de prueba. En el marcador real, sustituye el servidor de ejemplo por api.dosya.dev, usa 443 y conserva la ruta de montaje copiada. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Captura de Cyberduck 9.5.4 en macOS contra una API de dosya aislada con código actual. La misma prueba listó seis colecciones y transfirió 58 bytes. No certificó un cliente Windows ni los certificados de producción. La conexión real debe validar el certificado de `api.dosya.dev`. Investiga avisos de certificado o servidor antes de facilitar una clave.

## Elige la raíz correcta

Un marcador normal del espacio de trabajo lista **All**, **Documents**, **Videos**, **Images**, **Shared** y **Deleted**. Abre **All** y la carpeta de destino antes de subir. La raíz del montaje y las otras cinco colecciones son de solo lectura, incluso con Acceso completo. **All** es el árbol real del espacio de trabajo, no una carpeta extra en Archivos.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Cyberduck conectado al montaje de ejemplo con las colecciones All, Deleted, Documents, Images, Shared y Videos." width="2200" height="1600" loading="lazy" decoding="async" /></a><figcaption>Haz doble clic en All para llegar a las carpetas que admiten subidas de Cyberduck. Deleted es una vista, no un control para restaurar. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si la clave usa además **Elegir carpeta…**, esa carpeta pasa a ser raíz y aparecen sus hijos directamente. No hay colección All. Usa la misma URL de montaje copiada sin añadir otra vez el nombre de la carpeta de referencia. Moverla a la papelera bloquea la conexión hasta restaurarla. Fijar un espacio de trabajo por sí solo no fija una carpeta de referencia.

## Comprueba una subida y una descarga

1. Crea un texto local pequeño con nombre único, como `cyberduck-check-20261014.txt`. Conserva el original fuera del destino de descarga.
2. Abre una carpeta permitida en **All** o en la raíz de la carpeta de referencia. Usa **File → Upload…**, elige la muestra y espera a que Cyberduck complete la transferencia. Detente ante cualquier aviso de sobrescritura en esta primera prueba.
3. Actualiza el listado. En **Archivos** de dosya, abre el mismo espacio de trabajo y carpeta y compara nombre y tamaño en bytes. Que el cliente complete la transferencia no identifica el destino previsto.
4. Descarga la muestra remota a otro directorio local. Compara sus bytes con el original mediante comparación de archivos o SHA-256. Con marcadores de solo lectura, usa un archivo existente conocido en vez de subirlo.
5. Cierra la conexión y reabre el marcador para confirmar la ruta. Es una conexión a archivos en línea, no una sincronización de carpetas sin conexión.

## Resultado esperado

El marcador reabre la raíz prevista y el archivo de prueba descargado por Cyberduck coincide con el original. La copia en la nube está en el mismo espacio de trabajo de dosya. Guardar el marcador no crea una copia de seguridad sin conexión.

## Límites y consecuencias

WebDAV está disponible con cuentas gratuitas y de pago. Se aplican capacidad de almacenamiento, política de extensión y tamaño del espacio de trabajo y límites explícitos de rol y clave. Al acceder por WebDAV, no se aplican los máximos de solicitudes ni concurrencia de protocolo del plan; sí se aplica la cuota diaria de salida de las descargas. Hay límites separados de 600 solicitudes/minuto por usuario y 1.200 por IP. Ante **429**, espera **Retry-After** y reduce transferencias paralelas. Reconectar repetidamente no resuelve esos límites.

Subir a una ruta nueva devuelve 201. Sustituir una existente devuelve 204 y crea una versión de dosya. El historial guarda 10 versiones por defecto salvo que se cambie en el espacio de trabajo. Las versiones de propietarios gratuitos también están sujetas al proceso de depuración por conservación de siete días. Conserva una copia independiente antes de sobrescribir. Borrar desde el cliente mueve elementos aptos a la papelera y revoca sus enlaces para compartir. La papelera ocupa almacenamiento hasta el purgado: siete días para propietarios gratuitos y 30 para otros planes. El purgado es irreversible. Restaurar no recrea enlaces revocados.

## Resuelve el fallo concreto

| Respuesta | Recuperación |
| --- | --- |
| **401 Unauthorized** u otra petición de contraseña | Comprueba secreto completo, correo del propietario, caducidad y revocación. Una clave de sitio de WordPress no autentica WebDAV. |
| **500 Internal Server Error** al conectar | Espera al servicio de credenciales. No supongas que cambió un secreto válido. |
| **403 This API key is not permitted to use WebDAV** | Marca WebDAV en las restricciones de protocolo de esa clave o crea otra para este cliente. |
| **403 This role is not permitted to use WebDAV** | Pide al propietario o administrador del espacio de trabajo que permita este acceso. |
| **403 This API key is pinned to a different workspace** | Ajusta la ruta del marcador al espacio de trabajo fijado en la clave. |
| **411 Content-Length header is required** | La solicitud de subida necesita tamaño en bytes. Reintenta con un modo de cliente que lo envíe. |
| **409 Parent folder does not exist** | Actualiza y abre un destino real bajo All o la carpeta de referencia. |
| **423 Locked** | Resuelve el bloqueo del archivo o carpeta en dosya antes de reintentar. |
| **413** o **507** | Revisa el rechazo de tamaño o almacenamiento disponible. Cambiar el marcador no aumenta límites del espacio de trabajo. |

Cyberduck puede incluir la respuesta del servidor en su diálogo de error. Anota código, archivo y hora sin revelar la clave. Si falla una subida en la raíz, entra en **All**. Reconectar no permite escribir en vistas inteligentes de solo lectura.

## Retira el acceso de este ordenador

Desconecta la sesión de Cyberduck y quita su marcador cuando no lo necesites. Borra la credencial guardada aparte de Keychain Access o **Control Panel → User Accounts → Credential Manager → Windows Credentials**, según proceda. En **Perfil → Claves API** de dosya, revoca la clave dedicada a Cyberduck para impedir reutilizarla. Quitar marcador o clave conserva archivos de la nube. Borrarlos es otra acción.

## Guías relacionadas

- [Conexión y comportamiento de WebDAV](/integrations/webdav)
- [Controles de claves de API](/developers/api-key)
