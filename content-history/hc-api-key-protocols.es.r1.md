---
{
  "articleId": "hc-api-key-protocols",
  "locale": "es",
  "revision": 1,
  "title": "Limita una clave de API a los protocolos elegidos",
  "summary": "Limita una clave de API a REST, WebDAV, SFTP o S3. Prueba un acceso permitido y otro rechazado y evita combinaciones que el servidor no puede aplicar.",
  "category": "developers",
  "articleSlug": "api-key-protocols",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/web/src/lib/api-keys.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/access/gate.ts, apps/api/src/lib/access/credential.ts, apps/api/src/middleware.ts, apps/ftp-server/src/access.ts y apps/ftp-server/src/sftp.ts. Estado en producción: la matriz de compatibilidad de protocolos está pendiente de confirmación en el servicio real.",
  "related": [
    "hc-api-key",
    "hc-webdav-connect",
    "hc-rclone-copy"
  ],
  "keywords": [
    "clave restringida por protocolo",
    "clave WebDAV",
    "clave S3",
    "clave SFTP",
    "clave de API REST",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "a528b89d1ae7935e55e12000baaa152927711e80fad42efaf82102aff5273a89"
}
---
Los controles de protocolo deciden por qué vías de red se acepta el secreto. Se aplican junto con los permisos, el alcance del espacio de trabajo, el rol, las condiciones de origen y los límites de uso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" alt="Cuatro paneles: protocolos necesarios, credenciales S3 y acceso del rol independientes, solicitud permitida y rechazo del protocolo sin marcar mediante JSON, DAV, S3 o el cliente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: protocolos necesarios, credenciales S3 y acceso del rol independientes, solicitud permitida y rechazo del protocolo sin marcar mediante JSON, DAV, S3 o el cliente. <a class="workflow-map-full" href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-protocols-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-protocols-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Protocolos disponibles

En **Restricciones y caducidad** → **¿Cuál es su alcance?**, elige **Todos los protocolos** o **Solo los que elija**. Puedes elegir **WebDAV**, **SFTP**, **Pasarela S3** y **API REST**.

Si eliges protocolos por separado, marca al menos uno. Con la selección vacía, el formulario no envía ninguna restricción y el servidor guarda acceso sin restricciones a todos los protocolos.

## Pasos

1. Averigua qué protocolo usa realmente el cliente. No lo deduzcas del nombre del producto.
2. Abre **Crear clave API**, elige el permiso de operación mínimo y expande **Restricciones y caducidad**.
3. Elige **Solo los que elija**, marca los protocolos necesarios y deja los demás sin marcar.
4. Revisa el alcance del espacio de trabajo. No combines una carpeta de referencia con REST ni SFTP: una credencial anclada solo funciona por WebDAV y S3, aunque marques otros.
5. Genera y guarda la clave. Para S3, elige aparte **Activar** en **Credenciales S3** y copia el ID de clave de acceso y el secreto mostrados una vez, con el punto de conexión y la región.
6. Completa una solicitud inocua por un protocolo marcado. Prueba uno sin marcar y exige su rechazo, no una operación correcta.

## Reglas de compatibilidad

Elegir un protocolo no concede capacidad de lectura ni escritura. Una clave **Solo lectura** no puede modificar datos por un protocolo activado. **Solo subidas** no obtiene permiso de listado. El rol actual también necesita `access_webdav`, `access_sftp` o `access_s3` para esas pasarelas. Las rutas REST aplican sus propios permisos del rol.

La carpeta de referencia solo se aplica en WebDAV y S3. Añadir REST o SFTP no hace viable la combinación. S3 nunca autentica con `dos_…`: necesita el ID de clave de acceso y la clave secreta de acceso activados por separado. Una clave con **Rangos de IP permitidos** no usa SFTP porque el servidor actúa en tu nombre. El rechazo explica que no puede verificar tu dirección de origen e indica usar otro protocolo o quitar la restricción IP.

Cada protocolo tiene su respuesta de rechazo. REST devuelve JSON como `This API key is not permitted to use the api surface`; WebDAV, un error XML DAV con mensaje; S3, XML `AccessDenied`; y SFTP muestra en el cliente un fallo de autenticación u operación, sin JSON REST.

Cambiar protocolos exige sustituir la clave: las credenciales guardadas no se pueden modificar. Valida el protocolo nuevo antes de revocar la fila anterior definitivamente.

## Resultado esperado

La autenticación funciona por todos los protocolos elegidos que necesita el cliente. Un protocolo excluido devuelve su 403 o un fallo en el cliente. Elegir protocolos no amplía el permiso de operación de la credencial.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Restricciones de claves de API de dosya: selección de protocolos y controles de alcance." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Limitar protocolos reduce el impacto de reutilizar una clave por accidente. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Conecta con WebDAV](/integrations/webdav)
- [Usa rclone](/integrations/rclone)
