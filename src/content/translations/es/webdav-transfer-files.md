---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "es",
  "revision": 2,
  "title": "Sube y descarga archivos por WebDAV",
  "summary": "Sube y descarga archivos con el WebDAV de dosya, comprueba tamaños o sumas de comprobación y conoce los ámbitos, las subidas multiparte, las versiones y los errores de transferencia.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Código revisado en local el 2026-10-14 con apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts y apps/api/src/pages/webdav/[...path].ts. No se hizo ninguna transferencia de archivos en producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "transferir archivos WebDAV",
    "operaciones con unidades WebDAV montadas",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "6171c039e859d361fba4c8e3a7357382847ada99bf9485096bc69758d0f66d41"
}
---
WebDAV PUT sube al árbol real en **All** o en una raíz limitada a una carpeta, y GET descarga de rutas reales y de las vistas inteligentes planas. **Read only** permite descargar, pero no subir. **Solo subidas** permite subir, pero no descargar. Para verificar en ambos sentidos, el cliente necesita **Acceso completo** y los permisos correspondientes del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige una carpeta real en la que puedas escribir, completa un PUT, compara nombre, tamaño y suma de comprobación, y descarga un archivo de contenido conocido con otro nombre local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: elige una carpeta real en la que puedas escribir, completa un PUT, compara nombre, tamaño y suma de comprobación, y descarga un archivo de contenido conocido con otro nombre local. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Cada subida por WebDAV envía el archivo entero en una sola solicitud, y una solicitud admite como máximo unos 100 MB. Un archivo mayor se rechaza con 413 antes de llegar a tu espacio de trabajo. Para archivos más grandes, usa la aplicación web, el [punto de conexión S3](/integrations/s3-connect) con subidas multiparte o [rclone por S3](/integrations/rclone). dosya exige `Content-Length` al subir y comprueba el número real de bytes antes de confirmar. La política de extensión/tamaño del espacio de trabajo, la cuota de almacenamiento, los límites de tamaño por clave o rol y los de simultaneidad pueden rechazar la transferencia antes del envío o durante él.

## Pasos

1. Monta el punto de conexión del espacio de trabajo, el que lleva su nombre, con el correo del titular de la clave y la clave de API, y abre **All** o la raíz limitada. Elige un destino en el que puedas escribir y un archivo local de prueba con un nombre único.
2. Confirma que la clave y el rol permiten subir, y revisa el almacenamiento libre y el tamaño máximo por archivo. Sube la muestra y espera a que el cliente reciba la respuesta final del PUT.
3. Actualiza el destino y compara nombre y tamaño en Archivos de dosya. Si el cliente envía `OC-Checksum` con SHA-256/MD5 o `Content-MD5`, dosya rechaza una discrepancia con **Checksum mismatch: the bytes received do not match the digest the client declared**.
4. Elige un archivo remoto conocido que el rol permita descargar, guárdalo con otro nombre local y espera a que termine. dosya admite un rango de bytes cada vez y devuelve 206 en una descarga de rango válida.
5. Compara el tamaño descargado y calcula en local una suma de comprobación y compárala con la del original de confianza o de la muestra subida. No des por hecho que la fecha de modificación mostrada pruebe por sí sola que el contenido es idéntico.
6. Vuelve a conectar o actualiza el listado una vez para comprobar que el archivo sigue ahí. Borra las muestras solo después de verificar la subida y la descarga, porque una eliminación WebDAV permitida mueve el contenido a la papelera y revoca sus enlaces para compartir.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Vista general de WebDAV de dosya: la tarjeta Browse muestra Open, edit, save files para transferir desde unidades montadas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vista general de WebDAV de dosya: la tarjeta Browse muestra Open, edit, save files para transferir desde unidades montadas. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Un PUT sin longitud devuelve 411; una longitud no válida, 400; un rechazo de política o ámbito, 403; un archivo demasiado grande, 413; la cuota agotada, 507; el contenido protegido, 423; y un rechazo por uso o simultaneidad, 429 con `Retry-After`. Un cuerpo de subida más corto o más largo de lo declarado se rechaza, en lugar de registrarse con un tamaño incorrecto.

Subir a un nombre existente crea la siguiente versión y sustituye el contenido actual tras validar las condiciones previas de ETag. `If-Match` y `If-None-Match` pueden devolver 412 si otro cliente cambió o creó el destino. Si no sabes si una escritura se completó, comprueba el estado antes de repetirla.

## Resultado esperado

El archivo subido aparece en la carpeta de dosya deseada con el tamaño declarado, la copia descargada contiene los bytes esperados y las sumas de comprobación coinciden. Los fallos de ámbito, política, bloqueo, cuota, condición previa y uso se distinguen por su estado y su mensaje exactos.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Conecta dosya con Cyberduck](/integrations/webdav-cyberduck)
