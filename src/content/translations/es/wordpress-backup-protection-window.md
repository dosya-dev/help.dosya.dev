---
{
  "articleId": "hc-wordpress-backup-protection-window",
  "locale": "es",
  "revision": 1,
  "title": "Entiende las copias protegidas de WordPress",
  "summary": "Consulta cuándo vence el bloqueo de una copia de seguridad de WordPress, qué clave del sitio está restringida y cuándo puedes eliminar los datos protegidos en la nube.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-protection-window",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php y apps/api/src/pages/api/wp/connect/exchange.ts. No se probó en producción el comportamiento de «Entiende las copias protegidas de WordPress». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "plazo de protección de copias de seguridad de WordPress",
    "detalles de copias de seguridad de WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a9b4ad07083365bcb7dd8d6fed02a91334a2ceef5195da30994e4d65e235ba7"
}
---
Cada copia de seguridad remota de WordPress completada recibe una hora `locked_until`. Hasta entonces, la clave del sitio no puede borrar ni cambiar la copia protegida. La fila de **Backups** muestra **🔒 until …**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" alt="Cuatro paneles: identifica la fila guardada, confirma su indicador de dosya, distingue el vencimiento del bloqueo de la carpeta remota de las restricciones continuas de rutas de la clave del sitio y separa la eliminación local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: identifica la fila guardada, confirma su indicador de dosya, distingue el vencimiento del bloqueo de la carpeta remota de las restricciones continuas de rutas de la clave del sitio y separa la eliminación local. <a class="workflow-map-full" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **dosya Backup → Backups** en wp-admin y busca la fila remota por fecha de creación y nota.
2. Confirma que está guardada fuera del servidor: debe mostrar **dosya · not verified** o **dosya · verified**. Una fila **local** no tiene plazo de protección de dosya.
3. Lee **🔒 until …** y su ayuda emergente. La fecha usa la zona horaria del sitio de WordPress e indica solo cuándo vence el bloqueo de la carpeta remota. Las restricciones de rutas de la clave del sitio siguen vigentes después. El vencimiento no habilita ninguna ruta para modificar ni eliminar la copia de seguridad protegida.
4. Ese plazo es un control de la nube de dosya. No bloquea el archivo comprimido aparte del servidor de WordPress. El indicador tampoco informa sobre carpetas de copias anteriores referenciadas.
5. Si aún no ha vencido, deja la copia donde está. Desconectar el sitio revoca su clave y conserva las copias de seguridad guardadas. No acorta un bloqueo existente.
6. Distingue **Delete** de wp-admin del bloqueo de la nube. Borra el directorio local y solo comprueba dependencias locales más recientes. No espera al vencimiento del indicador ni elimina la carpeta remota protegida.

Las conexiones nuevas empiezan con 24 horas de protección. El modelo de planes contempla máximos superiores, pero los valores válidos para esta conexión son la fecha de la fila y el dato **Protection** de la pestaña **Dosya**.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Entiende las copias protegidas de WordPress»: página general del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Entiende las copias protegidas de WordPress»: página general del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila muestra cuándo vence exactamente el bloqueo de su carpeta remota. La credencial del sitio no puede cambiar esa carpeta de la nube antes. La eliminación local en wp-admin sigue siendo independiente y se rige por las dependencias de las copias de seguridad incrementales locales, no por el plazo de protección remoto.

## Guías relacionadas

- [Gestiona copias de seguridad de WordPress](/integrations/wordpress-backups)
- [Revisa el estado de las copias](/integrations/wordpress-review-backup-status)
