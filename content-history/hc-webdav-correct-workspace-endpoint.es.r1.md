---
{
  "articleId": "hc-webdav-correct-workspace-endpoint",
  "locale": "es",
  "revision": 1,
  "title": "Corrige el punto de conexión de un espacio de trabajo WebDAV",
  "summary": "Sustituye una URL WebDAV incorrecta por el punto de conexión con ID y etiqueta de dosya. Verifica el ID del espacio de trabajo y evita montajes ambiguos por nombres visibles.",
  "category": "integrations",
  "articleSlug": "webdav-correct-workspace-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/mount-token.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/pages/webdav/[...path].ts y apps/web/src/lib/integrations.test.ts. No se modificó ningún montaje en producción. Comprobación puntual del 23/10/2026: apps/api/src/lib/webdav/views.ts interpretPath y apps/api/src/lib/webdav/methods/propfind.ts; un montaje limitado a una carpeta muestra directamente la carpeta permitida, sin la colección virtual All. Se precisó cómo verificar un elemento conocido en cada tipo de raíz. Se conserva la fecha de revisión original del artículo; sin montaje en producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "corregir punto de conexión de espacio de trabajo WebDAV",
    "Fiabilidad de conexiones WebDAV",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "9a7de4b63d9765a3b31752fd9ebabbe2a629d6d64449f226306570cd6627c6bc"
}
---
La dirección WebDAV preferida de dosya es `https://api.dosya.dev/webdav/mount/{workspace_id}/{label}/`. El ID `ws_…` determina el espacio de trabajo; la etiqueta final solo da nombre a la unidad en Finder y el Explorador. Renombrar el espacio de trabajo o editar la etiqueta no redirige el montaje a otro espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" alt="Cuatro pasos para copiar la URL WebDAV con etiqueta, cotejar su ID de espacio de trabajo, sustituir el punto de conexión guardado y comprobar la raíz real o limitada a una carpeta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos para copiar la URL WebDAV con etiqueta, cotejar su ID de espacio de trabajo, sustituir el punto de conexión guardado y comprobar la raíz real o limitada a una carpeta. <a class="workflow-map-full" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Las URL antiguas admiten como primer token un ID, un nombre exacto o un slug de espacio de trabajo. Si dos espacios de trabajo accesibles tienen el mismo nombre, dosya responde con 409 y ofrece URL con ID y etiqueta. Copia la URL del espacio de trabajo activo para evitar esa ambigüedad.

## Pasos

1. En la web, cambia al espacio de trabajo deseado y abre **Integraciones → WebDAV**. Copia la URL completa de **Punto de conexión y credenciales**, incluidos `https://`, `/webdav/mount/`, el ID `ws_…`, la etiqueta y la barra final.
2. Coteja el segmento `ws_…` con el espacio de trabajo deseado. La etiqueta puede estar desactualizada o personalizada; no delimita el acceso. No sustituyas el ID por un nombre visible.
3. Termina las escrituras pendientes, desconecta el montaje antiguo y edita o crea su perfil de conexión con la URL copiada. Mantén separados del punto de conexión el correo del propietario de la clave y la clave de API.
4. Confirma que la clave de API permite WebDAV y que no está fijada a un espacio de trabajo, o lo está a este mismo. Si no coincide, devuelve **This API key is pinned to a different workspace**.
5. Vuelve a conectar y revisa la raíz. Sin límite de carpeta, muestra **All**, **Documents**, **Videos**, **Images**, **Shared** y **Deleted**. Una clave limitada a una carpeta abre esa carpeta directamente y no tiene el espacio de nombres de vistas inteligentes.
6. Sin límite de carpeta, abre **All**; con él, usa la raíz que abre directamente la carpeta permitida. Localiza un elemento conocido y compáralo con **Archivos** de dosya en el mismo espacio de trabajo. Retira el montaje obsoleto cuando la unidad correcta supere esta comprobación.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Vista general de WebDAV en dosya con el patrón de conexión con etiqueta `/webdav/mount/[workspace_id]/[name]/`." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vista general de WebDAV en dosya con el patrón de conexión con etiqueta `/webdav/mount/[workspace_id]/[name]/`. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los errores acotan el fallo del punto de conexión: **Workspace ID is required** indica que falta un token de montaje válido; **A labelled mount needs a name segment**, que falta la etiqueta; **Unknown workspace**, que no se resolvió el ID, nombre o slug; **Multiple of your workspaces are named…** ofrece URL con ID válidas. Un 403 tras resolverlo apunta a la pertenencia, fijación de la clave, carpeta de referencia, rol o condición, no a la sintaxis de la URL.

Cambiar el punto de conexión solo crea o modifica un montaje en el cliente. No mueve archivos, ni renombra el espacio de trabajo ni modifica los datos guardados.

## Resultado esperado

La conexión guardada usa la URL con etiqueta para el ID `ws_…` deseado, abre el espacio de trabajo o la carpeta de referencia correspondiente y muestra un elemento conocido de esa ubicación. El montaje de la raíz errónea queda desconectado sin cambiar el contenido en la nube.

## Guías relacionadas

- [Conecta con WebDAV](/integrations/webdav)
- [Resuelve errores de bloqueo y permisos de WebDAV](/integrations/webdav-lock-permission-errors)
