---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "es",
  "revision": 1,
  "title": "Sube y descarga archivos por WebDAV",
  "summary": "Sube y descarga archivos por WebDAV de dosya. Verifica tamaños o sumas de comprobación y conoce ámbitos, subidas multiparte, versiones y errores de transferencia.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts y apps/api/src/pages/webdav/[...path].ts. No se transfirieron archivos en producción.",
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
  "sourceRevision": 5,
  "sourceHash": "954afe84540094f40c711afd305aad60236c2654cdff7051747750e1fcc8f869"
}
---
WebDAV PUT sube al árbol real en **All** o una raíz limitada a una carpeta. GET descarga de rutas reales y vistas inteligentes planas. **Solo lectura** permite descargar, no subir. **Solo subidas** permite subir, no descargar. Para verificar en ambos sentidos, el cliente necesita **Acceso completo** y los permisos correspondientes del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Cuatro pasos: elige una carpeta real en la que puedas escribir, completa un PUT, compara nombre, tamaño y suma de comprobación, y descarga bytes conocidos con otro nombre local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: elige una carpeta real en la que puedas escribir, completa un PUT, compara nombre, tamaño y suma de comprobación, y descarga bytes conocidos con otro nombre local. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

dosya exige `Content-Length` al subir. Transmite archivos de más de 50 MiB en partes de 10 MiB y mide los bytes antes de confirmar. La política de extensión/tamaño del espacio de trabajo, la cuota de almacenamiento y los máximos de tamaño por clave o rol y de simultaneidad pueden rechazar la transferencia antes o durante el envío.

## Pasos

1. Monta el punto de conexión etiquetado del espacio de trabajo con el correo del titular de la clave y la clave de API. Abre **All** o la raíz limitada. Elige un destino en el que puedas escribir y una muestra local de nombre único.
2. Confirma que la clave y el rol permiten subir. Revisa almacenamiento libre y tamaño máximo por archivo. Sube la muestra y espera a que el cliente reciba la respuesta PUT final.
3. Actualiza el destino y compara nombre y tamaño en Archivos de dosya. Si el cliente envía `OC-Checksum` con SHA-256/MD5 o `Content-MD5`, dosya rechaza una discrepancia con **Checksum mismatch: the bytes received do not match the digest the client declared**.
4. Elige un archivo remoto conocido que el rol permita descargar. Guárdalo con otro nombre local y espera a que termine. dosya admite un rango de bytes cada vez y devuelve 206 en una descarga de rango válida.
5. Compara el tamaño descargado y calcula una suma de comprobación local frente al origen de confianza o la muestra subida. La fecha de modificación mostrada no prueba por sí sola que el contenido sea idéntico.
6. Reconecta o vuelve a listar una vez para verificar que el archivo sigue allí. Borra las muestras solo tras verificar ambos sentidos: una eliminación WebDAV permitida mueve el contenido a la papelera y revoca sus enlaces para compartir.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Vista general de WebDAV de dosya: la tarjeta Browse enumera Open, edit, save files para transferencias de unidades montadas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vista general de WebDAV de dosya: la tarjeta Browse enumera Open, edit, save files para transferencias de unidades montadas. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Un PUT sin longitud devuelve 411. Si es inválida, 400. Un rechazo de política o ámbito, 403. Un archivo demasiado grande, 413. Cuota agotada, 507. Contenido protegido, 423. Uso o simultaneidad, 429 con `Retry-After`. Un cuerpo de subida más corto o largo de lo declarado se rechaza, no se registra con un tamaño incorrecto.

Subir a un nombre existente crea la siguiente versión y cambia los bytes actuales tras validar las condiciones previas ETag. `If-Match` y `If-None-Match` pueden devolver 412 si otro cliente cambió o creó el destino. Verifica el estado antes de repetir una escritura de resultado incierto.

## Resultado esperado

El archivo subido aparece en la carpeta de dosya deseada con el tamaño declarado. La copia descargada contiene los bytes esperados y las sumas de comprobación coinciden. Los fallos de ámbito, política, bloqueo, cuota, condición previa y uso se distinguen por su estado y mensaje exactos.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Conecta dosya con Cyberduck](/integrations/webdav-cyberduck)
