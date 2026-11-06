---
{
  "articleId": "hc-lightroom-revoke-connection",
  "locale": "es",
  "revision": 1,
  "title": "Revoca la conexión de un catálogo de Lightroom",
  "summary": "Revoca la clave de un catálogo de Lightroom, confirma que la sesión de ese ordenador se cierra de inmediato y entiende por qué sus galerías publicadas siguen en línea.",
  "category": "integrations",
  "articleSlug": "lightroom-revoke-connection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/lightroom/connection.ts y apps/api/src/lib/lightroom/connect.ts. No se probó en producción el comportamiento de «Revoca la conexión de un catálogo de Lightroom». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "revocar conexión de Lightroom",
    "configuración de Lightroom Classic",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1c713ec390378722bf50a4eaa7a188ff2c9c5fb976375519621bf347e31d1b97"
}
---
Revocar una conexión de Lightroom elimina la clave de API creada para ese ordenador. Cierra la sesión del catálogo de inmediato tras la invalidación de la caché. No revoca enlaces de galerías ni elimina archivos ya publicados.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" alt="Cuatro pasos: identifica la fila del catálogo de Lightroom, pulsa Revocar, lee la advertencia y confirma Conexión revocada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: identifica la fila del catálogo de Lightroom, pulsa Revocar, lee la advertencia y confirma Conexión revocada. <a class="workflow-map-full" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Integraciones → Lightroom Classic** en la cuenta de dosya que autorizó el catálogo.
2. En **Tus conexiones de Lightroom**, identifica la instalación que debe dejar de publicar por sus valores **Ordenador**, **Conectado** y **Último uso**.
3. Abre el menú de acciones de esa fila y pulsa **Revocar**.
4. Lee **¿Revocar _ordenador_?** y la advertencia: **La sesión de Lightroom Classic en ese ordenador se cierra y ya no puede publicar. Las galerías ya publicadas siguen disponibles en línea.**
5. Pulsa el botón destructivo **Revocar** una vez y espera **Conexión revocada — Se ha cerrado la sesión de dosya de ese catálogo.** La fila debe desaparecer sin recargar la página.
6. En el ordenador afectado, actualiza el estado sin modificar nada. Para volver a publicar desde ese catálogo, reconecta mediante autorización en el navegador. La clave revocada no se puede restaurar.

Esto elimina una clave de API, no el catálogo de Lightroom ni ninguna colección, galería, URL para compartir o foto guardada. Reconectar crea una credencial nueva y sigue requiriendo permisos del espacio de trabajo para subidas, carpetas y enlaces para compartir.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Revoca la conexión de un catálogo de Lightroom»: tarjeta de integración de Lightroom Classic con una ilustración de diafragma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Revoca la conexión de un catálogo de Lightroom»: tarjeta de integración de Lightroom Classic con una ilustración de diafragma. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila de conexión elegida desaparece y esa instalación de Lightroom ya no puede autenticarse. Las galerías publicadas siguen accesibles según los ajustes de caducidad, contraseña y revocación de sus propios enlaces.

**No se pudo revocar.** conserva la fila e incluye el mensaje del servidor. No des por finalizado el acceso hasta ver el aviso de éxito o confirmar que la clave ya no está en **Perfil → Claves API**.

## Guías relacionadas

- [Crea y gestiona claves de API](/developers/api-key)
- [Elige una aplicación de dosya](/account/choose-app)
