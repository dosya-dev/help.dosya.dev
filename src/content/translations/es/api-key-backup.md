---
{
  "articleId": "hc-api-key-backup",
  "locale": "es",
  "revision": 1,
  "title": "Crea una clave de API para copias de seguridad",
  "summary": "Crea una clave Copia de seguridad para copias desatendidas: lee, sube y añade versiones nuevas, pero se rechaza si intenta eliminar, cambiar el nombre, mover o compartir.",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisión local del 2026-12-11 frente a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts, apps/api/src/lib/s3/operations/backup-scope.unit.test.ts y apps/api/migrations/0553_api_key_backup_scope.sql. Estado en producción: el permiso Copia de seguridad ya está activo; los ejemplos de esta revisión no se ejecutaron en el servicio real.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "clave de API para copias de seguridad",
    "permiso Copia de seguridad de una clave de API",
    "clave que solo añade",
    "copia de seguridad desatendida",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 1,
  "sourceHash": "da9b6b7aae729cd49689af492af405bf4247387823aefb90b786c7f3462908fe"
}
---
Una clave **Copia de seguridad** está pensada para tareas que se ejecutan sin nadie delante: un `dosya sync` nocturno, una tarea del NAS o tu propio script. Puede leer, subir y añadir versiones nuevas de archivos, así que la tarea envía los archivos modificados y después revisa su propio trabajo. No puede eliminar, mover a la papelera, cambiar el nombre, mover, copiar ni compartir nada. Si la credencial de la tarea falla o alguien la roba, no sirve para borrar ni filtrar lo que ya está guardado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="Cuatro paneles: elige Copia de seguridad en el formulario de la clave, limita la clave al espacio de trabajo de la copia, ejecuta una subida y un listado y confirma que se rechaza una eliminación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo elegir Copia de seguridad, limitar la clave, demostrar que la tarea puede subir y leer, y demostrar que no puede eliminar. <a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cuándo elegir Copia de seguridad

La tarjeta del formulario dice **Leer, subir y añadir versiones nuevas. No permite eliminar, cambiar el nombre, mover ni compartir.** Compárala con las opciones vecinas:

- **Solo subidas** añade archivos nuevos, pero no puede listar nada y rechaza cualquier subida que sustituiría un archivo activo. Una tarea con esta clave no puede saltarse los archivos que ya están en dosya ni comprobar su resultado.
- **Copia de seguridad** puede listar y descargar, subir archivos nuevos, volver a subir un archivo modificado como versión nueva y crear carpetas. Las rutas de `dosya sync` y `dosya upload --skip-existing` funcionan con ella.
- **Acceso completo** además puede eliminar, cambiar el nombre, mover y compartir. Resérvala para personas y herramientas que gestionan archivos, no para una tarea programada que solo copia.

## Pasos

1. Abre **Perfil → Claves API**, pulsa **Crear clave API** y ponle a la clave el nombre de la tarea y del equipo donde se ejecuta, por ejemplo `nas-nightly-backup`.
2. En **¿Qué puede hacer?**, elige **Copia de seguridad**. El formulario parte de **Acceso completo**, así que comprueba que la tarjeta marcada sea Copia de seguridad.
3. Abre **Restricciones y caducidad**. Fija el espacio de trabajo donde escribe la copia, permite solo los protocolos que usa la tarea y añade una lista de IP permitidas si el equipo tiene una dirección fija.
4. Pulsa **Generar clave**, copia el secreto mientras se muestra y guárdalo donde la tarea lo lee, por ejemplo con `dosya auth login` en ese equipo o en el almacén de secretos de la tarea.
5. Haz una subida real con la clave. Después lista la carpeta de destino con la misma clave y confirma que el archivo nuevo aparece con el tamaño esperado.
6. Prueba una eliminación inofensiva, como `DELETE /api/files/<test-file-id>` sobre un archivo de prueba, y exige el rechazo `This credential's scope is 'backup' and cannot perform DELETE …`. Luego elimina ese archivo de prueba con tu propia cuenta.

## Qué puede hacer la clave y qué no

Por REST, una clave Copia de seguridad puede llamar a todas las rutas de lectura, a todas las rutas `/api/upload/*`, a `POST /api/folders` y a las rutas de sincronización `/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` y `/api/sync/chunks/*`. Por WebDAV y S3 puede leer y escribir objetos; escribir en una ruta existente crea una versión nueva. SFTP sigue las reglas de REST.

Se rechaza al eliminar o mover a la papelera, vaciar la papelera, restaurar una versión antigua sobre la actual, cambiar el nombre, mover y copiar (incluidos MOVE y COPY de WebDAV y CopyObject de S3), bloquear u ocultar archivos, y también con enlaces para compartir, miembros, roles, invitaciones, ajustes del espacio de trabajo, facturación y gestión de claves de API. Cualquier ruta que dosya añada más adelante se trata como Acceso completo hasta que se clasifique, de modo que una función nueva nunca amplía en silencio una clave Copia de seguridad.

## Historial de versiones

Cada vez que vuelves a subir un archivo modificado, los bytes anteriores se guardan en su historial de versiones. Cada espacio de trabajo conserva un número limitado de versiones por archivo, así que una tarea que sube el mismo archivo muchas veces acaba expulsando su versión más antigua. Una clave Copia de seguridad no puede restaurar versiones; hazlo con tu propia cuenta desde el historial del archivo.

## Resultado esperado

La tarea sube y lista con la clave nueva, la eliminación de prueba recibe el mensaje de ámbito y esta credencial no permite quitar ni compartir nada del espacio de trabajo.

## Solución de problemas

**`This credential's scope is 'backup' and cannot perform …`.** La tarea intentó algo que una copia de seguridad no necesita, como quitar archivos que borraste en local. Usa un modo de sincronización que nunca elimine en dosya, como `push-safe`, o deja ese paso a una persona con una clave Acceso completo.

**Una subida con el mismo nombre creó una versión nueva en vez de un archivo nuevo.** Es el comportamiento de Copia de seguridad. Usa una clave Solo subidas si cada subida debe crear un archivo independiente.

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Elige ámbitos de la clave](/developers/api-key-scopes)
- [Haz una copia de seguridad de una carpeta con la CLI de dosya](/developers/cli-backup-folder)
