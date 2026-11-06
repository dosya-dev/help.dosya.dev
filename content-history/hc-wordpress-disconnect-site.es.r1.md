---
{
  "articleId": "hc-wordpress-disconnect-site",
  "locale": "es",
  "revision": 1,
  "title": "Desconecta un sitio de WordPress con seguridad",
  "summary": "Revoca la clave restringida de un sitio de WordPress, detén futuras subidas externas, conserva sus copias de seguridad y aprende a reconectarlo con seguridad cuando haga falta.",
  "category": "integrations",
  "articleSlug": "wordpress-disconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. No se desconectó ningún sitio de producción. Afirmaciones contrastadas con apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/[id]/disconnect.ts; apps/api/src/pages/api/wp/sites/[id]/disconnect.unit.test.ts; apps/wordpress/src/Wp/Connector.php; apps/wordpress/src/Wp/Admin/AdminPage.php; apps/wordpress/assets/js/dosya.js; y apps/wordpress/src/Wp/SiteKeyStore.php. Las ilustraciones muestran el flujo de decisión confirmado. Comprobación puntual del 23/10/2026: apps/wordpress/assets/js/dosya.js usa window.confirm en wp-admin y apps/web/src/pages/integrations/wordpress.tsx muestra botones Cancel y Disconnect. El texto de confirmación se distingue por interfaz. Se conserva la fecha de revisión integral.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "desconectar sitio de WordPress",
    "gestión de copias de seguridad de WordPress",
    "revocar clave de sitio de WordPress",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "b4cbdf67ff31ed04a3f2c6af9c79d3f774e39eef64753b8adec26ca670c5e1a7"
}
---
Desconectar revoca la clave restringida del sitio en dosya e impide futuras subidas externas. Las copias de seguridad ya guardadas en dosya, su carpeta, filas de base de datos y bloqueos de protección activos se conservan.

<figure class="help-screenshot"><a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp" alt="Desconexión segura de WordPress: identifica el sitio, revisa copias de seguridad conservadas, confirma y revoca el acceso." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba que las copias permiten recuperar datos antes de confirmar. Se retira el acceso del sitio elegido, pero se conservan sus copias subidas. <a href="/screenshots/wordpress-disconnect-site-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige el control según tu acceso. La cuenta que conectó el sitio puede usar **Integraciones → WordPress** en dosya. Un administrador de WordPress puede usar **dosya Backup → dosya** en esa instalación.
2. Antes de desconectar, verifica nombre y servidor exactos. Abre la carpeta del sitio y confirma al menos una copia utilizable si necesitas recuperación externa.
3. En dosya, abre **Acciones para _site_**, elige **Desconectar** y lee **¿Desconectar _site_ de dosya? Se conservan las copias de seguridad ya guardadas en dosya.** En wp-admin, pulsa **Disconnect** y lee el aviso equivalente del sitio.
4. En la web, elige **Cancelar** para conservar la conexión o pulsa **Desconectar** para continuar. En wp-admin, cancela o acepta la confirmación del navegador. Sus botones los aporta el navegador.
5. En la web, espera **Sitio desconectado** y `_site_ ya no está conectado. Sus copias de seguridad se conservan.` La fila desaparece de la lista activa.
6. En wp-admin, la página se recarga tras la solicitud. La tarjeta vuelve a **Store copies in dosya** con **Connect to dosya**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Página general de WordPress: el menú de la fila del sitio permite desconectarlo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La ruta web desconecta la fila indicada. wp-admin también puede desconectar su propio sitio con su credencial. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Se elimina la clave de API, se invalida su entrada de caché y el registro del sitio pasa a desconectado. Se conservan registros de copias de seguridad remotas, archivos, carpetas y bloqueos. Las copias locales del servidor de WordPress no cambian.

No puedes deshacer la revocación de la credencial. Reconectar autoriza una nueva clave del sitio y puede crear otra carpeta con un sufijo único. Comprueba el nuevo valor de **Folder** sin dar por hecho que se reutiliza el directorio conservado.

## Fallos y recuperación

- **No se pudo desconectar** en dosya significa que el servidor no confirmó la revocación. Mantén el estado del diálogo y reintenta tras comprobar la conexión.
- En wp-admin, el complemento intenta primero abortar una subida remota abierta y desconectar remotamente. Luego borra la clave local aunque falle esa llamada. Si vuelve a **Store copies in dosya**, reconecta antes de esperar otra copia externa.
- Si dosya muestra después **This site was disconnected from dosya.dev**, elige **Connect again**. Las copias que dosya conserva siguen seguras mientras las subidas están pausadas.
- Desconectar no cancela la programación local de WordPress. Las tareas pueden seguir creando copias solo en el servidor hasta fijar **Automatic backups** en **Off** en **Schedule**.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona las copias de seguridad de WordPress](/integrations/wordpress-backups)
