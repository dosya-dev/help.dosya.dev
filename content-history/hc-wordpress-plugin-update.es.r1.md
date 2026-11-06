---
{
  "articleId": "hc-wordpress-plugin-update",
  "locale": "es",
  "revision": 1,
  "title": "Actualiza el complemento de WordPress de dosya",
  "summary": "Actualiza con seguridad el complemento de WordPress de dosya, confirma la migración de su base de datos y prueba la programación y la conexión al espacio de trabajo guardadas.",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-update",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/wordpress/dosya-backup.php, apps/wordpress/src/Wp/Plugin.php, apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/readme.txt, apps/web/src/pages/integrations/wordpress.tsx. No se probó en producción el comportamiento de «Actualiza el complemento de WordPress de dosya». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "actualización del complemento de WordPress",
    "problemas de copias de seguridad de WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "08b723e6491dbd3ca8bd029508f91a3bec9a407503bdf612cbe1bb2d2af65ae6"
}
---
La versión actual del repositorio se identifica como dosya Backup 0.3.0. Al cambiar de versión, el complemento instala o actualiza su tabla de tareas y conserva los ajustes. Si el sitio nunca guardó ajustes, la programación automática queda desactivada para no añadir copias diarias por sorpresa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" alt="Cuatro paneles: anota ajustes y conexión, instala el paquete oficial, comprueba horario y espacio de trabajo conservados y completa una copia de seguridad de prueba de la base de datos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: anota ajustes y conexión, instala el paquete oficial, comprueba horario y espacio de trabajo conservados y completa una copia de seguridad de prueba de la base de datos. <a class="workflow-map-full" href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-update-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Antes de actualizar, abre **dosya Backup → Schedule** y anota programación, hora, número de copias locales, exclusiones, copia de protección y opciones de correo. Anota espacio de trabajo y carpeta conectados en la pestaña **dosya**.
2. Confirma que el servidor sigue cumpliendo los requisitos: WordPress 6.0+, PHP 7.4+, PHP de 64 bits y MySQL o MariaDB. Haz una copia de seguridad utilizable del sitio antes de cambiar el código.
3. Usa **Plugins → Add New → Upload Plugin** con el `dosya-backup.zip` oficial, o la actualización normal de WordPress si ofrece ese mismo paquete. No borres los datos del complemento para actualizar.
4. Distingue la activación de una migración posterior de versión. Los fallos de activación, como PHP sin 64 bits donde `PHP_INT_SIZE < 8`, base de datos no compatible o instalación de la tabla de tareas, desactivan el complemento y paran con `wp_die`. En la inicialización normal de `plugins_loaded`, un fallo de tabla al migrar la versión registra un error de inicialización y deja el complemento inactivo en esa solicitud.
5. Vuelve a abrir **dosya Backup** y comprueba programación y conexión guardadas. Si aparece **Connection to dosya lost**, vuelve a conectar sin pegar ni copiar la clave del sitio.
6. Haz una copia manual de la base de datos y revisa su estado final y registro. La prueba usa acceso a la tabla de tareas, creación de archivo comprimido y credencial remota existente con pocos datos.

Desactivar elimina las acciones programadas y en cola de Action Scheduler. No dejes el complemento inactivo si esperas copias de seguridad automáticas. Actualizar no comprueba que una copia antigua permita restaurar. Conserva la copia previa a la actualización.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Actualiza el complemento de WordPress de dosya»: página general del complemento." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Actualiza el complemento de WordPress de dosya»: página general del complemento. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El complemento actualizado carga, conserva la configuración guardada prevista y completa una copia de seguridad controlada. La migración registra la nueva versión de base de datos del complemento solo tras instalar correctamente la tabla de tareas.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona las copias de seguridad](/integrations/wordpress-backups)
