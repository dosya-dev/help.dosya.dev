---
{
  "articleId": "hc-api-key-folder",
  "locale": "es",
  "revision": 1,
  "title": "Restringe una clave de API a una carpeta del espacio de trabajo",
  "summary": "Ancla una clave de API a una carpeta para WebDAV o S3, verifica la rama del montaje y conoce el efecto de enviar a la papelera o eliminar definitivamente la carpeta de referencia.",
  "category": "developers",
  "articleSlug": "api-key-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/webdav/[...path].anchor-homes.unit.test.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/pages/s3/[...path].unit.test.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/lib/access/gate.ts, apps/api/src/middleware.ts, apps/api/src/lib/access/folder-scoped-keys.ts, apps/ftp-server/src/sftp.ts y apps/web/src/components/api-keys/api-keys-section.tsx. Estado en producción: queda por comprobar de nuevo el comportamiento de la carpeta de referencia tras la publicación.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "clave de API limitada a una carpeta",
    "clave de espacio de trabajo",
    "carpeta de referencia",
    "credencial restringida",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "ec9e9d1aaa4740e5769171a4bfb75305bc80a2b3cc5a8cec62661e2a179c6404"
}
---
La carpeta de referencia hace que la rama elegida sea la raíz visible para la credencial. La restricción se aplica en las pasarelas WebDAV y S3, no en REST ni SFTP.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" alt="Cuatro paneles: carpeta de referencia, WebDAV o credenciales S3 mostradas una vez, permiso de protocolo del rol y rechazo de una ruta de otra carpeta del mismo nivel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: carpeta de referencia, WebDAV o credenciales S3 mostradas una vez, permiso de protocolo del rol y rechazo de una ruta de otra carpeta del mismo nivel. <a class="workflow-map-full" href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-folder-access-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Combinación admitida

Abre **Perfil → Claves API**, elige **Crear clave API** y expande **Restricciones y caducidad**. En **¿Cuál es su alcance?**, elige un espacio de trabajo y usa **Elegir carpeta…**. El selector se titula **Limitar clave a una carpeta**. Confirma con **Seleccionar carpeta**.

Elige **WebDAV** o **Pasarela S3** en **Protocolos**. El rol del espacio de trabajo necesita `access_webdav` para WebDAV o `access_s3` para S3. REST normal responde con JSON y `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway`. El cliente SFTP muestra un fallo de autenticación o de solicitud de su pasarela.

## Pasos

1. Crea una estructura de prueba desechable en un espacio de trabajo, con un archivo dentro de la carpeta de referencia prevista y otro en una carpeta del mismo nivel.
2. En el diálogo de la clave, elige el permiso de operación, fija el espacio de trabajo, elige la carpeta de referencia con **Elegir carpeta…** y permite WebDAV o S3.
3. Genera el secreto `dos_…` para WebDAV. Para S3, expande la clave guardada, elige **Activar** en **Credenciales S3** y copia **ID de clave de acceso**, **Clave secreta de acceso**, **Punto de conexión** y **Región** al mostrarse una sola vez.
4. Confirma el permiso del protocolo en el rol del miembro. Monta WebDAV o accede al espacio de trabajo S3 y comprueba que la raíz empiece en la carpeta elegida.
5. Lee o escribe el elemento de prueba permitido dentro de esa rama, según el permiso elegido.
6. Solicita la ruta de la carpeta del mismo nivel y confirma el rechazo. Registra el límite verificado y revoca la clave desechable.

## Ciclo de vida de la carpeta de referencia

Siguen aplicándose el ámbito, el protocolo, el rol actual del miembro, los bloqueos y las demás condiciones de la clave. WebDAV devuelve textos como `This API key is not permitted to use WebDAV` o `This role is not permitted to use WebDAV`. S3 devuelve XML `AccessDenied` con el mensaje equivalente de pasarela o rol. La restricción de carpetas del propio miembro puede limitar aún más la credencial. Una combinación incompatible devuelve `This API key is anchored outside your permitted folder`.

Enviar la carpeta de referencia a la papelera hace que WebDAV y S3 respondan `This API key's anchor folder is no longer available`. Restaurarla puede permitir usar su ID de nuevo. Eliminar definitivamente esa carpeta o una rama que la contenga elimina todas las claves ancladas allí y borra sus cachés de autenticación REST/S3. No puedes recuperar esas claves.

Mover o renombrar una carpeta de referencia existente conserva su ID. Los clientes ven la misma rama con su nueva ubicación o nombre. No reciben otra credencial con un ámbito nuevo.

## Resultado esperado

La raíz del protocolo expone la carpeta elegida y sus descendientes. No accede a carpetas del mismo nivel. Si se envía a la papelera o elimina definitivamente la carpeta de referencia, deniega el acceso sin ampliarlo.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restricciones de claves de API de dosya para limitar el espacio de trabajo, la carpeta y el protocolo." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Combina la carpeta de referencia con el permiso de operación adecuado. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Elige el permiso de la clave](/developers/api-key-scopes)
- [Restringe un miembro a una carpeta](/workspaces/folder-access)
