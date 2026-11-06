---
{
  "articleId": "hc-webdav-diagnose-read-only",
  "locale": "es",
  "revision": 1,
  "title": "Diagnostica un montaje WebDAV de solo lectura",
  "summary": "Revisa por qué el montaje WebDAV de dosya es de solo lectura: ámbito de la clave de API, rol en el espacio de trabajo, vista inteligente, carpeta de referencia y bloqueos.",
  "category": "integrations",
  "articleSlug": "webdav-diagnose-read-only",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/integrations/webdav.tsx, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/mkcol.ts, apps/api/src/lib/webdav/methods/move.ts y apps/api/src/lib/webdav/methods/get.ts. No se intentaron escrituras en producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "webdav diagnosticar solo lectura",
    "fiabilidad de conexión WebDAV",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "dd612265dc96de3ed79fcbd4b911c1b882ab604bce8cb60989a85be75bc8da31"
}
---
Un montaje puede listar archivos y rechazar cambios por motivos independientes. La clave de API puede ser **Solo lectura**; el rol del espacio de trabajo carecer de permisos de subida, creación, cambio de nombre, movimiento o borrado; el destino ser una vista de solo lectura; o un archivo, carpeta superior, Vault o copia de seguridad de WordPress estar bloqueados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" alt="Cuatro fases: registra la acción WebDAV rechazada, compara el ámbito y la operación, prueba bajo All o la rama de referencia y revisa los bloqueos del producto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro fases: registra la acción WebDAV rechazada, compara el ámbito y la operación, prueba bajo All o la rama de referencia y revisa los bloqueos del producto. <a class="workflow-map-full" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

En un montaje sin carpeta de referencia, **All** es el árbol real editable. **Documents**, **Videos**, **Images**, **Shared** y **Deleted** son vistas planas de solo lectura, aunque puedas cambiar el mismo archivo por **All**. Un montaje limitado a una carpeta no reserva vistas inteligentes: una carpeta real llamada Documents es normal.

## Pasos

1. Reproduce una operación inocua con una carpeta vacía de nombre único o un archivo pequeño y registra el estado HTTP o el texto del cliente. Anota si falló listar, descargar, subir, crear carpeta, renombrar, mover o borrar.
2. En **Perfil → Claves API**, revisa **Permiso** de la credencial. **Solo lectura** no permite PUT, MKCOL, MOVE, DELETE ni LOCK; **Solo subidas** permite subir, pero no descargar; MOVE/renombrar y DELETE exigen **Acceso completo**.
3. Confirma WebDAV, el acceso al espacio de trabajo o carpeta de referencia y las condiciones de IP, horario, uso, tamaño y concurrencia de la clave. Confirma después que el rol permite WebDAV y la acción exacta.
4. Si la ruta empieza por una vista inteligente, repite en **All**, en la carpeta real del archivo. Leer desde **Documents** o **Shared** no prueba que la vista admita escrituras.
5. Revisa bloqueos del destino y su carpeta superior. dosya devuelve 423 para archivos bloqueados, antecesores sellados, copias de seguridad protegidas o destinos que no admiten contenido nuevo. Desbloquea con el proceso del producto correspondiente, no con un token LOCK WebDAV.
6. Corrige la causa y reintenta una vez. Actualiza el cliente y Archivos de dosya. Borra la prueba solo tras confirmar que la creación o subida se guardó.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página de WebDAV de dosya: tras conectar el montaje, la fase de exploración indica abrir, editar y guardar archivos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página de WebDAV de dosya: tras conectar el montaje, la fase de exploración indica abrir, editar y guardar archivos. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los mensajes exactos habituales son **API key scope 'read' cannot upload files**, **Upload not allowed**, **Folder creation not allowed**, **API key scope must be 'full' to move/rename**, **Delete not allowed**, **This is a read-only smart view** y **This role is not permitted to use WebDAV**. Un 412 corresponde a una condición previa por un cambio de estado, no a un acceso de solo lectura. Un 429 indica un límite de uso o de solicitudes: respeta `Retry-After`.

Ampliar el ámbito de la clave no evita un rol restrictivo ni un bloqueo de contenido del espacio de trabajo. Usa una clave dedicada solo con las operaciones necesarias para el cliente.

## Resultado esperado

Identificas la clave, el rol, la ruta, la condición o el bloqueo exactos del rechazo. Tras corregirlo con autorización, una escritura de prueba funciona en **All** o la rama de referencia y aparece en Archivos de dosya. De lo contrario, el montaje sigue siendo de solo lectura a propósito.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Resuelve bloqueos y errores de permisos WebDAV](/integrations/webdav-lock-permission-errors)
