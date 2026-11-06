---
{
  "articleId": "hc-wordpress-reconnect-site",
  "locale": "es",
  "revision": 1,
  "title": "Reconecta un sitio de WordPress desconectado",
  "summary": "Reconecta un sitio de WordPress tras revocar o perder las claves locales. Conserva las copias de seguridad en la nube y verifica con seguridad la nueva ruta de subida limitada.",
  "category": "integrations",
  "articleSlug": "wordpress-reconnect-site",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php, apps/wordpress/src/Wp/Connector.php, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/api/src/pages/api/wp/sites/[id]/disconnect.ts. No se probó «Reconecta un sitio de WordPress desconectado» en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "reconectar sitio de WordPress",
    "resolver copias de seguridad de WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d997d122569300700e23c20c9e33b5327f9fd51e85ccdc33fff178326f15d51e"
}
---
Debes reconectar si se revocó la clave guardada del sitio o no se puede descifrar tras cambiar las claves de seguridad de WordPress. Las copias de seguridad existentes en dosya siguen a salvo, pero las subidas se pausan hasta completar otra aprobación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" alt="Cuatro paneles: identifica una clave ilegible o revocada, aprueba Connect again, anota la nueva carpeta del sitio y confirma que una copia de seguridad manual llega a dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: identifica una clave ilegible o revocada, aprueba Connect again, anota la nueva carpeta del sitio y confirma que una copia de seguridad manual llega a dosya. <a class="workflow-map-full" href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-reconnect-site-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **dosya Backup → dosya** e identifica el estado. **Connection to dosya lost** significa que cambiaron las claves de seguridad locales. **This site was disconnected from dosya.dev** indica que se revocó la clave remota.
2. Anota carpeta anterior, última subida, conservación y protección si siguen visibles. No borres copias de seguridad antiguas mientras recuperas el acceso.
3. Elige **Connect again**, inicia sesión en la cuenta de dosya deseada y selecciona **Guardar copias en el espacio de trabajo** para el espacio de trabajo correcto.
4. Elige **Permitir** una vez y vuelve enseguida. El código de autorización es de un solo uso y caduca en 5 minutos. La solicitud pendiente de WordPress caduca a los 15 minutos.
5. Confirma la nueva tarjeta **Connected to dosya**. El flujo crea otra credencial del sitio y puede crear una carpeta con un sufijo único. No presupongas que vuelve a enlazar la cadena remota anterior.
6. Inicia una copia de seguridad manual y espera **dosya · not verified** o **dosya · verified**. Usa **Open in dosya ↗** para confirmar la nueva carpeta antes de modificar la copia antigua que conservaste.

Si el navegador devuelve **This connect link expired or was already used. Start again.**, inicia otra aprobación desde wp-admin. No reutilices la URL ni un código de otra sesión del navegador.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Reconecta un sitio de WordPress desconectado»: página general del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Reconecta un sitio de WordPress desconectado»: página general del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las subidas se reanudan con otra credencial limitada a la carpeta del sitio. Las copias de seguridad anteriores siguen en dosya: desconectar o reconectar no las elimina. La nueva conexión empieza con su propia copia de seguridad completa actual.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad](/integrations/wordpress-backups)
