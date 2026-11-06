---
{
  "articleId": "hc-wordpress-backup-failed",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un fallo de copia de seguridad de WordPress",
  "summary": "Lee el error exacto de la copia de seguridad de WordPress, distingue una copia local de una subida fallida, corrige la causa y reintenta el mismo contenido con seguridad.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-failed",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Remote/RemoteStage.php, apps/wordpress/assets/js/api.js. No se probó en producción el comportamiento de «Resuelve un fallo de copia de seguridad de WordPress». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "fallo de copia de seguridad de WordPress",
    "problemas de copias de seguridad de WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "287526476d58e2169d2470738b745374ea65f59f6553c4c044a582651834684d"
}
---
Un fallo puede ocurrir antes de obtener una copia de seguridad utilizable o después de completar el archivo comprimido local, al enviarlo a dosya. La tarjeta de estado y los indicadores de **Backups** distinguen ambos casos. Conserva el texto del error antes de reintentar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" alt="Cuatro paneles: encabezado del fallo, clasificación con View log, corrección de la causa conservando la última copia de seguridad válida y un reintento del mismo contenido que termina con un indicador de copia completada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: encabezado del fallo, clasificación con View log, corrección de la causa conservando la última copia de seguridad válida y un reintento del mismo contenido que termina con un indicador de copia completada. <a class="workflow-map-full" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En wp-admin de WordPress, abre **dosya Backup → Backups**. Necesitas ser administrador del sitio o administrador de red en multisitio. Los demás roles no pueden ejecutar ni inspeccionar trabajos.
2. Lee el encabezado de estado y pulsa **View log**. Anota la hora de la copia de seguridad, el contenido solicitado y el error exacto. **Failed · …** indica que no hay archivo comprimido restaurable. **dosya · upload failed** indica que existe el archivo local y solo falló su copia externa.
3. Corrige la causa antes de repetir. Libera espacio para errores de archivo comprimido, restablece HTTPS saliente para errores de dosya o reconecta si la pestaña **Dosya** dice **Connection to dosya lost** o **This site was disconnected from dosya.dev**.
4. Si casi no queda almacenamiento, revisa exclusiones o capacidad. El complemento avisa al 90 % de uso. Si se llena, omite la siguiente subida y conserva la copia solo en este servidor.
5. Pulsa **Retry now** una vez. La tarjeta repite el contenido `full`, `db` o `files` del intento fallido. No lo cambia sin avisar.
6. Mantén la página abierta mientras avanza. La página consulta el estado cada 300 ms aproximadamente, cada 3 segundos si está ocupado. Si se pierde la conexión, la página reintenta tras 1, 3 y 10 segundos antes de mostrar un fallo.

No borres la última copia de seguridad válida durante el diagnóstico. Los directorios de trabajo incompletos de más de 24 horas pueden limpiarse. Las copias locales completadas siguen el ajuste independiente **Keep on this server**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Resuelve un fallo de copia de seguridad de WordPress»: página del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Resuelve un fallo de copia de seguridad de WordPress»: página del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila nueva termina con **local**, **dosya · not verified** o **dosya · verified**, sin indicador de fallo. Si solo falla la subida, puedes descargar y restaurar la copia local. Reintenta cuando vuelva la conexión. Una copia de seguridad posterior completada elimina el estado persistente de fallo de copia.

## Guías relacionadas

- [Conecta WordPress](/integrations/wordpress-connect)
- [Gestiona copias de seguridad](/integrations/wordpress-backups)
