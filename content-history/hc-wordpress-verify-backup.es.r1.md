---
{
  "articleId": "hc-wordpress-verify-backup",
  "locale": "es",
  "revision": 1,
  "title": "Verifica una copia de seguridad de WordPress completada",
  "summary": "Confirma una copia de seguridad local de WordPress, distingue la subida de la verificación remota y comprueba, si lo necesitas, la integridad de sus volúmenes locales.",
  "category": "integrations",
  "articleSlug": "wordpress-verify-backup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Cli.php, apps/wordpress/src/Archive/VolumeReader.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ListPayload.php. No se probó «Verifica una copia de seguridad de WordPress completada» en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "wordpress verificar copia de seguridad",
    "detalles de copia de seguridad WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b4925cd8c4b95dbbbfc303d8ed6d7c8a470362a8bf135077b666b59a2962e6f7"
}
---
Un archivo comprimido completo, una subida correcta y la verificación remota son estados distintos. Revisa primero las acciones disponibles y el indicador de almacenamiento de la fila. Usa después WP-CLI si necesitas validar los bytes de los volúmenes locales.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" alt="Cuatro paneles: localiza la fila completada, distingue indicadores remotos, verifica todos los volúmenes locales con wp dosya verify y prueba a restaurar en un sitio desechable." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: localiza la fila completada, distingue indicadores remotos, verifica todos los volúmenes locales con wp dosya verify y prueba a restaurar en un sitio desechable. <a class="workflow-map-full" href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-verify-backup-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **dosya Backup → Backups** y localiza la fila por fecha de creación, nota, tipo y contenido. Una fila fallida no ofrece Restore ni Download y no es una copia de seguridad completada.
2. Confirma el comprobante local: una fila completada normal muestra tamaño y descargas de volúmenes y ofrece **Restore**. **local** indica que la copia solo existe en este servidor WordPress.
3. Lee el indicador remoto. **dosya · uploading** sigue incompleto; **dosya · not verified** indica que se aceptó la finalización de la subida sin que dosya confirme aún todos los volúmenes; **dosya · verified** acredita la verificación remota.
4. Si tienes línea de comandos, ejecuta `wp dosya list` para copiar el ID exacto y después `wp dosya verify <backup-id>`. Lee cada volumen local y comprueba SHA-256 y la estructura del archivo comprimido.
5. **N volumes verified.** solo prueba la integridad local. **Volume N is missing or damaged.** indica el primer volumen local que falla; no cambia el indicador remoto.
6. Conserva la fila y sus dependencias y prueba una restauración controlada en una instalación desechable. Verificar no prueba que la aplicación restaurada funcione bien.

La finalización remota valida hasta 2.000 volúmenes y 2.000 referencias, comprueba que los archivos sigan activos, estén en las carpetas correctas y tengan los tamaños indicados. Solo acepta referencias a copias subidas o verificadas del mismo sitio.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Verifica una copia de seguridad de WordPress completada»: complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Verifica una copia de seguridad de WordPress completada»: complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La copia de seguridad tiene una fila local completada utilizable, un estado remoto claro y, si usaste WP-CLI, un comprobante de integridad de los volúmenes locales. Sabes si solo existe en local, si está subida y pendiente de verificación o si está verificada en remoto.

## Guías relacionadas

- [Gestiona copias de seguridad de WordPress](/integrations/wordpress-backups)
- [Revisa una copia de seguridad](/integrations/wordpress-review-backup-status)
