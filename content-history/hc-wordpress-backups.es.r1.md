---
{
  "articleId": "hc-wordpress-backups",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona las copias de seguridad de WordPress",
  "summary": "Inicia copias de seguridad de WordPress con el contenido elegido. Consulta estados locales y de dosya, registros y descargas. Revisa la conservación antes de borrar con seguridad.",
  "category": "integrations",
  "articleSlug": "wordpress-backups",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. No se hicieron copias de seguridad, restauraciones ni eliminaciones en producción. Afirmaciones contrastadas con apps/wordpress/src/Wp/Admin/templates/backups.php; apps/wordpress/src/Wp/Admin/templates/partials/status-card.php; apps/wordpress/src/Wp/Admin/templates/partials/backup-row.php; apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php; apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php; apps/wordpress/src/Wp/Admin/ListAssembler.php; apps/wordpress/src/Wp/Admin/Ajax.php; apps/wordpress/assets/js/backups.js; apps/wordpress/src/Wp/SettingsSchema.php; apps/wordpress/src/Jobs/BackupJob.php; y apps/wordpress/tests/e2e/remote.sh. Los diagramas describen comportamiento confirmado en el código.",
  "related": [
    "hc-wordpress-connect",
    "hc-storage-usage"
  ],
  "keywords": [
    "historial de copias de seguridad de WordPress",
    "desconectar WordPress",
    "copia de seguridad del sitio",
    "subida de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d634d6fb184ce5b719f02a2739e42b861e366fae254c6df5492044daeebdb21"
}
---
Usa **Backups** en WordPress para crear una copia de seguridad de base de datos y archivos, solo de base de datos o solo de archivos. Distingue la copia del servidor de la guardada en dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" alt="Copias de seguridad de WordPress: contenido elegido, progreso, estados de almacenamiento, registros y comprobaciones para borrar con seguridad." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige el contenido de la copia de seguridad, deja finalizar la tarea reanudable y lee **Stored** antes de descargar, restaurar o quitar nada. <a class="workflow-map-full" href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-light-href="/screenshots/wordpress-backups-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backups-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En wp-admin, abre **dosya Backup**. Solo un administrador de sitio único (`manage_options`) o de red multisitio (`manage_network_options`) puede usar estos controles.
2. En **Backups**, lee la tarjeta de estado antes de iniciar otra tarea. **No backup yet**, **Backed up on this server**, **Uploading to dosya**, **Uploaded to dosya, not yet verified** y **Verified restorable** indican etapas distintas.
3. Pulsa **Back up now** y elige **Database and files**, **Database only** o **Files only** en **What to back up**.
4. Si quieres, rellena **Note (optional)**. Se guardan hasta 80 caracteres y la nota aparece bajo la fecha de creación.
5. Pulsa **Start backup**. Solo puede ejecutarse una copia de seguridad o restauración a la vez. La página desactiva inicios que compitan mientras la tarea avanza en pasos cortos reanudables.
6. Espera el aviso del resultado y busca la fila por **Created** y **Type**. La tabla también muestra **Contents**, **Size** y **Stored**. Hay 20 filas por página y paginación **Newer backups** y **Older backups**.
7. **local** significa «guardado solo en este servidor». Prefiere **dosya · verified** antes de depender de la copia externa. **dosya · not verified**, **dosya · uploading** y **dosya · upload failed** requieren atención.
8. Abre **More actions** para **Download manifest**, volúmenes `v0001.dosya` numerados, **View log** o **Delete**. Una descarga incremental necesita su cadena anterior. Usa una copia completa para migrar.

La primera copia de seguridad remota es completa. Las siguientes pueden ser incrementales si la cadena subida anterior es apta. La fila indica `incremental, <size> new`. El tamaño predeterminado del volumen es 64 MiB y se valida entre 16 y 256 MiB. La conservación local admite 1–30 copias. Schedule muestra 3, 5 y 10, salvo otro valor guardado.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Pantalla de claves de API de Zapier: recuerda que las copias de seguridad de WordPress se gestionan en wp-admin, no en esta página de integración." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>No gestiones copias de seguridad de WordPress desde esta referencia de Zapier. Vuelve a **dosya Backup → Backups** para estados, descargas, restauración y eliminación local. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila completada indica contenido y tamaño en bytes. **Stored** dice si la copia de seguridad recuperable está en local, se sigue transfiriendo o dosya la verificó. El pie suma todas las copias y bytes conservados en este servidor de WordPress.

## Resuelve acciones fallidas o bloqueadas

- **Last backup failed: _cause_** mantiene visible la copia de seguridad anterior correcta. Elige **View log**, corrige la causa y usa **Retry now**. Se repite el contenido elegido de la tarea fallida.
- **dosya connection lost, uploads paused** indica que puede existir la copia local, pero la transferencia externa necesita **Connect again**.
- **A backup or restore is running.** Espera a que acabe antes de borrar otra copia local.
- **Delete** desactivado indica cuántas copias incrementales más recientes dependen de esa base. Borra primero las dependientes. Esta página elimina la copia del servidor, pero conserva la de dosya.
- Las tareas automáticas pueden retrasarse: WP-Cron arranca con una visita al sitio. **Backup overdue** solo aparece tras 1,5 intervalos de programación, cuando se ha perdido, en la práctica, una ejecución completa.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Entiende el uso del almacenamiento](/uploading/storage-usage)
