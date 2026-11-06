---
{
  "articleId": "hc-wordpress-connect-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Conecta un sitio WordPress a un espacio de trabajo de dosya",
  "summary": "Aprueba un sitio WordPress para un espacio de trabajo de dosya. Conoce su clave restringida y confirma los datos de carpeta, conservación y protección.",
  "category": "integrations",
  "articleSlug": "wordpress-connect-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/connect/wordpress.tsx, apps/api/src/lib/wp/connect.ts, apps/api/src/pages/api/wp/connect/authorize.ts, apps/api/src/pages/api/wp/connect/exchange.ts, apps/wordpress/src/Wp/Connector.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php y apps/wordpress/readme.txt. No se probó en producción «Conecta un sitio WordPress a un espacio de trabajo de dosya». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "conectar WordPress a espacio de trabajo",
    "operaciones de copias de seguridad WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b47995de6f0d65efb97c5758448b8f0000c6dc354f5f760702e0d2edb22786ba"
}
---
La conexión da a una instalación de WordPress una clave `wp_site` propia restringida a una carpeta de sitio nueva. No da al complemento acceso general al espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" alt="Cuatro paneles: inicia Connect to dosya, elige entre todos los espacios de trabajo a los que perteneces, con permisos comprobados al pulsar Permitir, aprueba el acceso restringido a la carpeta y confirma los datos de conexión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: inicia Connect to dosya, elige entre todos los espacios de trabajo a los que perteneces, con permisos comprobados al pulsar Permitir, aprueba el acceso restringido a la carpeta y confirma los datos de conexión. <a class="workflow-map-full" href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-connect-workspace-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma WordPress 6.0 o posterior, PHP 7.4 o posterior, conexión MySQL o MariaDB y PHP de 64 bits. Inicia sesión en la cuenta de dosya que pertenece al espacio de trabajo de destino.
2. En wp-admin, abre **dosya Backup → dosya** y selecciona **Connect to dosya**. La solicitud de aprobación del navegador caduca a los 15 minutos en WordPress.
3. En **Guardar copias en el espacio de trabajo**, elige el espacio deseado. El selector lista todos los espacios de trabajo a los que perteneces. Preselecciona el activo si aparece y, si no, la primera fila. No filtra antes por permisos de copia de seguridad.
4. Lee la autorización y elige **Permitir** una vez. La autorización exige por separado `create_folders` y `upload_files`. Un rol insuficiente devuelve **You don't have permission to back up a site into this workspace** y no crea conexión. La clave aceptada queda restringida a la nueva carpeta del sitio en `WordPress Backups`.
5. Vuelve a wp-admin dentro del plazo de canje único. El código dura 5 minutos y no se reutiliza. Si caduca, indica **This connect link expired or was already used. Start again.**
6. Confirma **Connected to dosya** y anota los datos de **Folder**, **Retention** y **Protection**. Después haz una copia de seguridad manual y espera la insignia de copia fuera del servidor.

El sitio envía su dirección, nombre y copias de seguridad a dosya. Si PHP no tiene sodium, el complemento avisa de que la clave del sitio se guarda sin cifrar en la base de datos de WordPress.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Conecta un sitio WordPress a un espacio de trabajo de dosya»: página del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Conecta un sitio WordPress a un espacio de trabajo de dosya»: página del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El sitio tiene su credencial restringida y una carpeta única en `WordPress Backups`. La pestaña dosya indica cuenta y espacio de trabajo. Las conexiones actuales empiezan con 7 días de conservación y 24 horas de protección. Se aplican los valores mostrados, aunque la página del plan indique topes más altos.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad WordPress](/integrations/wordpress-backups)
