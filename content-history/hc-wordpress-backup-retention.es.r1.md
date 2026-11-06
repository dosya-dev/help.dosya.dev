---
{
  "articleId": "hc-wordpress-backup-retention",
  "locale": "es",
  "revision": 1,
  "title": "Conoce la conservación de copias de seguridad de WordPress",
  "summary": "Compara el número de copias de seguridad locales con la caducidad remota. Conserva las dependencias incrementales y conoce qué copia de WordPress seguirá disponible.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-retention",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Admin/templates/schedule.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts y apps/api/src/pages/api/wp/connect/exchange.ts. No se probó en producción «Conoce la conservación de copias de seguridad de WordPress». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "conservación de copias de seguridad de WordPress",
    "detalles de copias de seguridad de WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d714f9bd0ac27c0c5a5b69c33bc3c3b78e3e5955016798009a163bfec143b5fb"
}
---
WordPress conserva copias de seguridad locales por número y remotas por fecha de caducidad. Son políticas independientes. Depurar una copia local no prueba que la de dosya haya caducado. La caducidad remota no cambia cuántas copias locales conserva el complemento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" alt="Cuatro paneles: número de copias de seguridad locales que conservar, conservación remota del sitio conectado, depuración tras una copia correcta y condiciones automáticas que reinician una cadena completa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: número de copias de seguridad locales que conservar, conservación remota del sitio conectado, depuración tras una copia correcta y condiciones automáticas que reinician una cadena completa. <a class="workflow-map-full" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **dosya Backup → Schedule** y lee **Keep on this server**. Se aceptan de 1 a 30 copias locales. Una instalación nueva usa 3 por defecto.
2. Abre la pestaña **dosya** y lee **Retention** del sitio conectado. Las conexiones nuevas actuales empiezan con 7 días, aunque el plan de la cuenta admita un tope de conservación mayor.
3. Vuelve a **Backups** y compara la fecha de creación de cada copia con ambas políticas. Al completar la copia remota, se fija `expires_at` con los días de conservación guardados del sitio.
4. Completa una copia de seguridad antes de esperar que se depuren las copias locales. Se depura tras el éxito y se conserva cualquier copia anterior referenciada por una incremental que se mantenga.
5. No borres una completa antigua solo porque quede fuera del número de copias que quieres conservar. La interfaz impide borrarla si alguna copia más reciente depende de ella e indica cuántas son.
6. Si una fila posterior es completa, es un reinicio automático de cadena. Se crea una copia completa si no hay manifiesto remoto anterior utilizable, la cadena base tiene al menos 30 días, no se puede consultar la lista anterior, faltan volúmenes locales necesarios o se supera el tope de referencias. wp-admin no tiene un control para forzar una completa.

El ajuste local solo quita copias completadas antiguas tras una ejecución correcta. La revisión del código confirmó que la API asigna `expires_at`, pero no halló ningún contrato local de limpieza que garantice el borrado en producción justo en ese segundo.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Guía «Conoce la conservación de copias de seguridad de WordPress»: página del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Guía «Conoce la conservación de copias de seguridad de WordPress»: página del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Puedes identificar qué copias se rigen por el número local y cuáles tienen caducidad remota. Las bases incrementales necesarias siguen en local mientras se referencien. El registro remoto muestra la fecha de caducidad sin prometer un minuto exacto de borrado físico.

## Guías relacionadas

- [Gestiona las copias de seguridad de WordPress](/integrations/wordpress-backups)
- [Revisa el estado de las copias](/integrations/wordpress-review-backup-status)
