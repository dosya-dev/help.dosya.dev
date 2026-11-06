---
{
  "articleId": "hc-sftp-resume-transfer",
  "locale": "es",
  "revision": 1,
  "title": "Reanuda una transferencia SFTP interrumpida",
  "summary": "Reanuda descargas SFTP sin cambios con lecturas por desplazamiento. Reinicia subidas desde cero para evitar corrupción por prefijos ausentes y verifica todos los bytes.",
  "category": "integrations",
  "articleSlug": "sftp-resume-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión del 14/10/2026: apps/web/src/pages/integrations/sftp.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/sftp.astro; apps/ftp-server/src/sftp.ts; apps/ftp-server/src/api.ts; apps/ftp-server/src/vfs.ts; apps/ftp-server/src/config.ts; apps/ftp-server/src/access.ts; apps/ftp-server/src/memory-limit.ts; apps/ftp-server/src/streaming-writer.ts; apps/ftp-server/dosya-sftp.service; apps/api/src/middleware.ts; apps/api/src/middleware.sftp-metering.unit.test.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/ftp-server/src/sftp.unit.test.ts; apps/ftp-server/src/sftp.write-size-limit.unit.test.ts; apps/ftp-server/src/streaming-writer.unit.test.ts; apps/ftp-server/src/sftp.stale-read.unit.test.ts; apps/api/src/pages/api/files/[id]/download.ts; apps/api/src/lib/usage/enforce.ts. Se revisó la contabilización de transferencia de salida por tamaño completo del origen al conceder la descarga, con getFileDownloadUrl/openRangeReader en apps/ftp-server/src/api.ts. Las lecturas por desplazamiento se derivan de READ; la falta de reanudación de subidas, de OPEN vacío y del ensamblado en CLOSE. El esquema sustituye un diagrama heredado engañoso. Sin pruebas de transferencia en producción. Referencias oficiales: https://man.openbsd.org/sftp.1; https://man.openbsd.org/ssh_config.5. Corrección puntual de código comprobada el 23/10/2026 en apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts y apps/api/src/lib/kv-cache.ts. Se distinguieron los TTL de caché SFTP de la propagación separada de autorización API. Se precisaron la latencia configurable de listados y la sustitución de versiones cuando corresponde. La fecha de revisión integral y las capturas conservan su alcance original. Sin acciones en producción. Corrección puntual de semántica de comandos comprobada el 23/10/2026 con archivos locales desechables: shasum -a 256 mostró resúmenes distintos para entradas distintas y devolvió exit0 sin comparar igualdad. Las instrucciones de macOS y PowerShell exigen ahora comparar explícitamente los hashes mostrados. La fecha de revisión integral y las capturas conservan su alcance original. No se hicieron transferencias en producción.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "reanudar transferencia sftp",
    "operaciones del cliente SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "7163ea3b370196b19442ab140d1d6e22272e2942c5c17f453e7d4680a08643fc"
}
---
**Reanuda una descarga solo si el archivo local parcial es el comienzo intacto del archivo remoto actual. Reinicia las subidas interrumpidas desde cero.** El servidor SFTP de dosya admite lecturas por desplazamiento, pero cada OPEN de escritura empieza con el búfer vacío. La opción Resume del cliente no reconstruye con seguridad el prefijo existente.

La diferencia importa aunque el cliente ofrezca **Resume** y **Overwrite**. Que un cliente SFTP admita algo no demuestra que el servidor de almacenamiento conectado lo permita.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" alt="Esquema de interrupción SFTP: distingue descargas y subidas, verifica un prefijo sin cambios, usa reget para el parcial local y compara los bytes completos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reanudar descargas exige bytes de origen sin cambios; recuperar subidas envía el original completo desde cero. <a class="workflow-map-full" href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-light-href="/screenshots/sftp-resume-transfer-process-2026-10-14.webp" data-dark-href="/screenshots/sftp-resume-transfer-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Decide si puedes reanudar

| Dirección interrumpida | Recuperación segura |
| --- | --- |
| Descarga de dosya al ordenador | Usa un cliente con desplazamientos, como `reget` de OpenSSH, solo si el archivo remoto y el prefijo local no han cambiado. |
| Subida del ordenador a dosya | Desactiva Resume/Append y envía de nuevo todo el original, mejor con un nombre único de prueba o recuperación. |
| Dirección o identidad del parcial incierta | Conserva una copia del parcial local e inicia una transferencia limpia a otra ruta. |

Al reanudar una descarga, el cliente suele empezar a leer desde la longitud del archivo local parcial. El servidor acepta READ con un desplazamiento en bytes y devuelve EOF al alcanzar el tamaño remoto. No compara tus bytes parciales con el prefijo remoto ni negocia una instantánea bloqueada entre sesiones desconectadas. Nombres o tamaños idénticos no prueban que el contenido siga intacto.

## Pasos: reanuda una descarga sin cambios con OpenSSH

1. Conserva el archivo interrumpido en su ruta local actual. Confirma qué espacio de trabajo, carpeta remota y nombre lo produjeron. No renombres otro archivo para hacerlo pasar por ese parcial.
2. Vuelve a conectar con tus credenciales de correo/clave de API y la clave del servidor SSH de confianza:

```sh
sftp -P 2222 -o User=you@example.com -o PreferredAuthentications=password -o PubkeyAuthentication=no sftp.dosya.dev
```

3. En el indicador de comandos, entra en el mismo espacio de trabajo y carpeta remota. Compara `ls -l` con la transferencia original: un origen menor, otra versión u otro archivo exige descargar de cero. Si otro miembro o integración pudo sustituirlo, usa `get` a una ruta local nueva.
4. Si el origen no ha cambiado y el parcial le corresponde, ejecuta:

```text
sftp> cd "My Workspace"
sftp> reget source.bin ./source.partial.bin
```

Sustituye ambos nombres por tus rutas reales. El [manual de sftp](https://man.openbsd.org/sftp.1) de OpenSSH documenta `reget` como descarga reanudada y advierte que cambiar contenido existente puede corromper el resultado. Consulta el manual del cliente instalado para comprobar que admite el comando. No uses `reput`, que reanuda subidas.
5. Al finalizar, compara el número final de bytes y SHA-256 completo con un original fiable o referencia descargada por separado. La descarga reanudada puede alcanzar el tamaño esperado con un prefijo distinto.

En macOS, ejecuta `shasum -a 256 source.partial.bin source.reference.bin` para mostrar ambos hashes y compara tú los dos valores hexadecimales: el comando no verifica su igualdad. En Windows PowerShell, usa `Get-FileHash -Algorithm SHA256` para cada copia local y compara los hashes mostrados. Valores SHA-256 idénticos confirman bytes completos idénticos; comparar nombres no.

## Resultado esperado

La descarga reanudada tiene todos los bytes del original y su SHA-256. La subida reiniciada aparece como archivo completo en la nube tras cerrarse correctamente, sin depender de un parcial previo en el servidor.

## Prueba inocua de reanudación de descarga

Usa una muestra remota desechable cuyos bytes originales ya tengas en local, con nombre nuevo y sin cambios simultáneos. Evita archivos sensibles o irreemplazables. Descarga la muestra a `resume-check.partial.bin`, interrumpe el cliente tras recibir algunos bytes y conserva ese parcial local. Vuelve a conectar al mismo origen y usa `reget` a esa ruta parcial exacta.

Compara el tamaño remoto/de origen, el tamaño local final y SHA-256 con tu original. Si el cliente borró el parcial o terminó antes de la interrupción, no queda parcial para reanudar. Repite solo con una muestra inocua suficientemente grande. La prueba valida la descarga de ese cliente, sin demostrar reanudación de subidas en producción. No se hizo una prueba real del protocolo al redactar esta guía.

## Recupera una subida interrumpida

La pasarela reúne fragmentos de escritura por conexión e inicia la confirmación de subida a dosya en **CLOSE**. Antes no expone esos fragmentos como parcial remoto persistente. Perder la conexión antes de CLOSE no deja un prefijo guardado para reanudar. Si se pierde durante o después de CLOSE, el backend puede haber confirmado ya. Revisa **Archivos**, el tamaño y los bytes descargados antes de dar la subida por fallida.

Cada OPEN de escritura empieza con fragmentos vacíos, incluso si existe el nombre. Las marcas append, truncate y exclusive-create no garantizan conservar bytes anteriores ni proteger de colisiones aquí. En subidas pequeñas, los huecos no enviados pueden llenarse de ceros al ensamblar; el ensamblado multiparte mayor rechaza huecos. Reanudar enviando solo desde un desplazamiento puede fallar o sustituir un archivo por contenido corrupto. Evita **Resume**, **Append**, `reput`, `put -a` y la reanudación automática de subidas del cliente.

Conserva el original local completo. Elige un nombre de destino nuevo, vuelve a conectar y usa un `put` normal que envíe todo el archivo desde cero. Espera el resultado de cierre, descarga la copia completa de la nube a otra ruta local y compara todos sus bytes/hash. Solo tras verificarla organiza o sustituye a propósito el destino existente.

Si ya existe el nombre en la nube, la subida completa normal usa la vía de sustitución/versiones de dosya. Las versiones tienen retención limitada: por defecto son 10 y las antiguas de propietarios gratuitos se depuran tras siete días. Sobrescribir no garantiza una copia de seguridad indefinida. `rm`/`rmdir` borran contenido de la nube a la papelera si se permite y revocan sus enlaces para compartir. No borres un original remoto válido para facilitar la reanudación. El borrado definitivo pierde el contenido de forma irreversible.

## Límites, tiempos y errores

La pasarela SFTP distribuida admite subidas de hasta **352 MiB**, pero pueden ser más estrictos el almacenamiento disponible, la política de tamaño/tipo del espacio de trabajo o los límites explícitos de clave/rol. Subir solo el sufijo pendiente no evita el máximo: el mayor desplazamiento escrito participa en la comprobación de tamaño. Las descargas admiten desplazamientos y, a partir de 64 MiB, obtienen intervalos acotados en vez de leer todo el archivo. Reanudar puede reducir los bytes reenviados al cliente local, pero cada autorización de descarga nueva o renovada contabiliza el tamaño completo del origen. Reabrir la descarga solicita otra autorización; actualizar una URL de descarga por intervalos caducada puede solicitar otra. Reanudar no garantiza que tu cuota de transferencia de salida solo cuente el sufijo restante.

Es normal una pausa al cerrar: entonces empieza la transferencia al almacenamiento en la nube. No es un parcial SFTP persistente esperando Resume. Espera un éxito o fallo explícito y revisa el destino. No se garantiza cuánto tardará en completarse.

| Error o resultado sospechoso | Acción |
| --- | --- |
| **no such file** / **no such file or directory** | Revisa el espacio de trabajo y la ruta remotos; comprueba si el origen se movió o borró. |
| **handle is not open for reading** o **unknown or already-closed file handle** | Vuelve a conectar con un manejador nuevo de descarga; no puedes reutilizar uno desconectado. |
| **write past the … MB per-file limit** | Envía el archivo completo por otra vía de subida adecuada. Reintentar desplazamientos no eleva el máximo. |
| **upload finished with … bytes of non-contiguous data still parked** | Reinicia la subida desde cero: el cliente dejó un intervalo ausente. |
| **close failed: API …** | Revisa el estado/política de la API y Archivos. Un porcentaje no es comprobante de confirmación. |
| Tamaño correcto y hash distinto | Conserva la copia sospechosa y descarga de nuevo todo desde un origen confirmado a una ruta nueva. |

La caché SFTP de inicio de sesión o rol correspondiente puede conservar la decisión hasta 60 segundos. La autorización API usa cachés separadas: ese intervalo no garantiza la revocación total. Verifica el límite cambiado tras propagarse la invalidación. Al cerrar una subida se revisan los permisos; un destino revocado puede rechazar la confirmación final aunque se aceptaran bytes. Corrige el acceso o los límites de solicitudes antes de reiniciar y usa una clave SFTP dedicada sin carpeta de referencia ni restricción de IP permitidas.

## Guías relacionadas

- [Conexión SFTP, confianza y credenciales](/integrations/sftp-connect)
- [Versiones de archivos y recuperación](/files/version-history)
