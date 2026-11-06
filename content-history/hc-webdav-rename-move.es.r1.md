---
{
  "articleId": "hc-webdav-rename-move",
  "locale": "es",
  "revision": 1,
  "title": "Renombra y mueve archivos por WebDAV",
  "summary": "Renombra o mueve un archivo de dosya por WebDAV con una clave de acceso completo, confirma los permisos del rol y evita sobrescribir destinos por accidente.",
  "category": "integrations",
  "articleSlug": "webdav-rename-move",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026 frente a apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/backup-lock.ts y apps/api/src/pages/webdav/[...path].ts. No se renombró ni movió ningún recurso de producción. Comprobación puntual del 23/10/2026: se verificaron apps/api/src/lib/webdav/methods/move.ts y su move.repo.unit.test.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/workspace-do/repo/files.ts y la restauración de apps/api/src/pages/api/files/[id]/index.ts: sobrescribir con MOVE envía a la papelera el archivo desplazado y revoca sus enlaces. Puede restaurarse antes de la depuración tras comprobar los permisos habituales y resolver conflictos con nombres activos. Restaurarlo no reactiva enlaces revocados. Esta distinción sustituye la afirmación general de irreversibilidad. Se mantiene la fecha de revisión completa original; sin escrituras en producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "renombrar y mover por WebDAV",
    "operaciones en unidades montadas WebDAV",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "04d39591c09db3a644a5f082c7cc69d24c3e0456f7a26bed50a77090dfe2169b"
}
---
WebDAV usa una solicitud MOVE para renombrar, cambiar de carpeta o ambas cosas. dosya exige una clave de API con **Acceso completo**. El rol del espacio de trabajo debe permitir renombrar si cambia el nombre, subir si cambia la carpeta superior y eliminar si se sobrescribe un destino existente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" alt="Cuatro pasos: comprueba permisos de acceso completo, elige un destino sin ocupar, ejecuta un MOVE de WebDAV y verifica las carpetas de origen y destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: comprueba permisos de acceso completo, elige un destino sin ocupar, ejecuta un MOVE de WebDAV y verifica las carpetas de origen y destino. <a class="workflow-map-full" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Hazlo en **All** o en el árbol real de un montaje con carpeta de referencia. Las vistas sin anclar **Documents**, **Videos**, **Images**, **Shared** y **Deleted** son proyecciones de solo lectura: no pueden ser origen ni destino de MOVE.

## Pasos

1. Confirma que la clave tiene **Acceso completo**, incluye WebDAV y alcanza el espacio de trabajo actual. Verifica los permisos del rol para renombrar si cambia el nombre y para subir si se mueve a otra carpeta.
2. Inspecciona el origen en Archivos de dosya y elige un destino cuyo nombre final esté libre. Anota carpeta de origen y destino, nombre, tamaño y versión actual antes de la operación.
3. Comprueba bloqueos de archivo, antecesores, Vault y copias de seguridad de WordPress en el elemento y ambos árboles de carpetas. Un origen protegido o un destino sellado devuelve 423 y debe desbloquearse en dosya.
4. Renombra o arrastra el elemento una vez en el cliente WebDAV y espera el resultado de MOVE. El destino debe seguir en el mismo origen WebDAV de dosya y dentro del espacio de trabajo o carpeta de referencia montados.
5. Actualiza ambas carpetas. Confirma que la ruta de origen ya no se resuelve y que en el destino aparece un único elemento con el nombre y tamaño previstos.
6. Abre Archivos de dosya en el destino y verifica el elemento. Si el cliente indica 409 o 412, actualiza y comprueba el estado tras los cambios simultáneos antes de intentar moverlo otra vez.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página de WebDAV de dosya con la conexión de montaje y la fase Browse, donde empiezan las acciones de archivos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página de WebDAV de dosya con la conexión de montaje y la fase Browse, donde empiezan las acciones de archivos. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

MOVE permite sobrescribir salvo que el cliente envíe `Overwrite: F`. Si ya existe un archivo y se sobrescribe, dosya lo envía a la papelera, revoca sus enlaces para compartir y devuelve 204 tras sustituirlo. El rol necesita permiso para eliminar archivos propios o de cualquiera, según el propietario del destino. Un destino nuevo devuelve 201. El desplazado puede recuperarse de la papelera hasta la depuración definitiva, con los permisos habituales de restauración. Resuelve antes cualquier conflicto de nombre activo en su ubicación original. Restaurarlo no recrea sus enlaces revocados. Elige un nombre libre para evitar desplazar otro archivo y revocar sus enlaces.

No se pueden sobrescribir recursos de tipos distintos. Un destino inválido o ausente devuelve 400/409; un origen oculto aparece como 404 y una colisión concurrente devuelve **Conflict: resource was modified concurrently, retry the move**.

## Resultado esperado

Un MOVE deja el archivo con el nombre y la carpeta previstos, desaparece la ruta anterior y WebDAV coincide con Archivos de dosya. No se sobrescribe ningún destino previo salvo que hayas previsto esa acción y sus efectos en la papelera y los enlaces para compartir.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Conecta dosya a Cyberduck](/integrations/webdav-cyberduck)
