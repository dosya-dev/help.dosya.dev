---
{
  "articleId": "hc-webdav-clear-stale-credentials",
  "locale": "es",
  "revision": 1,
  "title": "Borra credenciales WebDAV antiguas",
  "summary": "Quita un inicio de sesión WebDAV antiguo de dosya del cliente o del almacén de credenciales del sistema. Reconecta con el correo y la clave de API correctos de forma segura.",
  "category": "integrations",
  "articleSlug": "webdav-clear-stale-credentials",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts y apps/web/src/components/api-keys/api-keys-section.tsx. No se probaron diálogos de credenciales del sistema ni autenticación en producción. Comprobación puntual del 23/10/2026: se revisaron interpretPath en apps/api/src/lib/webdav/views.ts y apps/api/src/lib/webdav/methods/propfind.ts. Un montaje con carpeta de referencia muestra directamente la carpeta permitida, sin la colección virtual All. Se precisó cómo verificar un elemento conocido según la raíz. Se mantiene la fecha de revisión integral; sin montaje en producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "webdav borrar credenciales antiguas",
    "fiabilidad de conexión WebDAV",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "4849289e95a3ebd7fc85318d8983833daceb5ad343c77d87cfd2aa59df826841"
}
---
Un cliente WebDAV puede seguir enviando una contraseña antigua tras actualizar el montaje visible. dosya usa HTTP Basic: el usuario debe coincidir con el correo del propietario de la clave de API sin distinguir mayúsculas. La contraseña debe ser una clave `dos_…` completa válida. La contraseña de la cuenta, un prefijo parcial o una clave revocada o de otro correo reciben **401 Unauthorized**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" alt="Cuatro fases: desconecta el montaje WebDAV, borra solo el acceso antiguo de dosya, comprueba la nueva clave y reconecta al punto de conexión con nombre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro fases: desconecta el montaje WebDAV, borra solo el acceso antiguo de dosya, comprueba la nueva clave y reconecta al punto de conexión con nombre. <a class="workflow-map-full" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Antes de borrar credenciales, copia el punto de conexión de **Integraciones → WebDAV** y anota el ID de espacio de trabajo previsto. Borrar una credencial de todo el servidor puede afectar a montajes que usen ese mismo acceso `api.dosya.dev`. Borra la entrada coincidente más específica y prepárate para reconectarlos.

## Pasos

1. Finaliza las transferencias activas, cierra archivos abiertos desde el montaje y desconecta o desmonta el volumen de dosya afectado. El cliente puede mantener una conexión autenticada hasta cerrarlo.
2. Abre su almacén de credenciales: puede ser Keychain Access en macOS, Credential Manager en Windows o el propio perfil de conexión de una aplicación WebDAV.
3. Busca `api.dosya.dev`, el punto de conexión WebDAV o el correo guardado. Borra solo la credencial de Internet/red antigua o la contraseña del perfil concreto; no quites accesos del navegador o del sistema ajenos.
4. En **Perfil → Claves API** de dosya, confirma que la nueva clave esté activa, incluya **WebDAV**, llegue al espacio de trabajo del punto de conexión y pertenezca al correo que usarás. Si ya no tienes el secreto completo antiguo, genera una clave dedicada nueva.
5. Reconecta con la URL con nombre copiada de la integración. Usa el correo del propietario de la clave como usuario y la clave de API completa como contraseña. Rechaza peticiones de tu contraseña normal de dosya.
6. Sin carpeta de referencia, abre **All**; con ella, usa la carpeta permitida que se abre como raíz. Lista una carpeta conocida de ese árbol y descarga un archivo inocuo. Prueba a escribir algo desechable solo si el ámbito de la clave y el rol lo permiten. Así distingues una autenticación correcta de un rechazo posterior por permisos.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página WebDAV de dosya con fases Get API Key, URL de montaje con nombre y Browse tras borrar un acceso guardado." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página WebDAV de dosya con fases Get API Key, URL de montaje con nombre y Browse tras borrar un acceso guardado. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Un 401 tras limpiar el almacén apunta a datos Basic: cabecera mal formada, contraseña `dos_` ausente, clave inválida o revocada, correo incorrecto del propietario o clave de sitio WordPress. Un 403 indica autenticación correcta con rechazo por protocolo, horario/IP, espacio de trabajo fijado, pertenencia o rol. Si falla la consulta de autenticación del servidor, devuelve 500 en vez de pedir otra contraseña.

Revocar la clave de API antigua en dosya detiene usos posteriores, pero no borra copias guardadas en dispositivos. Borrar una credencial local no revoca la clave en otros sitios. Haz ambas cosas para retirar el acceso por completo.

## Resultado esperado

El cliente pide y guarda el par previsto de correo/clave de API, abre el montaje del espacio de trabajo correcto y una lectura conocida funciona. Los rechazos restantes indican ámbito WebDAV, espacio de trabajo, rol, condición o regla de contenido, no una contraseña antigua oculta.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Resuelve bloqueos y errores de permisos WebDAV](/integrations/webdav-lock-permission-errors)
