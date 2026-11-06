---
{
  "articleId": "hc-sftp-download-file",
  "locale": "es",
  "revision": 1,
  "title": "Descarga un archivo por SFTP",
  "summary": "Descarga un archivo de dosya por SFTP. Verifica el recuento local de bytes o su suma de comprobación. Revisa lecturas por desplazamiento, permisos y fallos de rutas antiguas.",
  "category": "integrations",
  "articleSlug": "sftp-download-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/ftp-server/src/sftp.ts, apps/ftp-server/src/vfs.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/block-cache.ts y packages/test-harness/tests/sftp.int.test.ts. No se descargaron objetos de producción.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "descargar archivo sftp",
    "operaciones del cliente SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec2badf29d6a0232f95ea9a453c1f0e8b8f0020fe8b3dbebebecf0a6d5706ea5"
}
---
SFTP de dosya admite lecturas normales y por desplazamiento. Los archivos menores de 64 MiB se leen en memoria; a partir de 64 MiB se usan intervalos acotados, por lo que una descarga grande puede tardar en empezar o ir a otra velocidad. SFTP no limita el tamaño de descarga, pero los límites de rol, clave, transferencia de salida y concurrencia pueden rechazarla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" alt="Cuatro fases: anota la ruta remota y el tamaño, descarga a una ruta local nueva, compara los bytes y SHA-256 y reanuda solo si el archivo sigue intacto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro fases: anota la ruta remota y el tamaño, descarga a una ruta local nueva, compara los bytes y SHA-256 y reanuda solo si el archivo sigue intacto. <a class="workflow-map-full" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Usa una clave de API **Solo lectura** o **Acceso completo** que incluya SFTP y el espacio de trabajo deseado. El usuario debe coincidir exactamente con el correo del propietario de la clave, incluidas mayúsculas. En `/`, elige un nombre o slug del listado antes de acceder a sus carpetas.

## Pasos

1. Conecta a `sftp.dosya.dev` por el puerto `2222`, ejecuta `ls` y entra en el espacio de trabajo del archivo. Anota la ruta remota y el tamaño de `stat` o del listado del cliente.
2. Elige un destino local nuevo para no confundir un archivo parcial anterior con esta descarga. En OpenSSH usa `get "remote-name.ext" "./remote-name.ext"`; en un cliente gráfico, **Download**.
3. Espera a que finalice sin `read failed`, **Permission denied** ni **No such file**. Una ruta ausente se consulta una vez más si la caché del directorio había indicado que faltaba.
4. Compara el recuento local de bytes con el listado remoto. Para comprobar la integridad, calcula SHA-256 del archivo descargado y compáralo con una suma de comprobación fiable o una copia de origen verificada por separado.
5. Si se interrumpió sin cambiar el archivo remoto, reanuda con un cliente de lecturas por desplazamiento. Reinicia desde cero si cambiaron el nombre remoto, el tamaño o la versión actual durante la interrupción.
6. Abre el archivo local completo y vuelve a listar el directorio remoto. Guarda el registro y la operación exacta si otra descarga devuelve bytes distintos. SFTP no tiene consola ni comando de hash en el servidor.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página general SFTP de dosya con comandos put y get en la tarjeta de transferencia, incluido get para descargar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página general SFTP de dosya con comandos put y get en la tarjeta de transferencia, incluido get para descargar. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Permission denied** puede indicar que al rol del espacio de trabajo le falta acceso SFTP o descarga. **No such file** abarca rutas ausentes u ocultas; sustituir un archivo puede dejar un ID en caché antiguo. La pasarela actualiza una vez la ruta si el objeto anterior devuelve 404. Las lecturas limitadas respetan `Retry-After` hasta tres reintentos; los fallos transitorios de red GET o 500/502/504 tienen como máximo dos.

Una descarga correcta solo crea una copia local. No borra, comparte ni cambia el archivo remoto de dosya. Borrar en local no afecta al almacenamiento en la nube salvo que el cliente envíe un borrado remoto aparte.

## Resultado esperado

Hay un archivo local completo en el destino elegido, su tamaño coincide con el listado remoto actual y las sumas de comprobación se comparan con los bytes descargados. El original sigue en el mismo espacio de trabajo y la misma carpeta de dosya.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Conecta por SFTP con una clave restringida](/integrations/sftp-restricted-key)
