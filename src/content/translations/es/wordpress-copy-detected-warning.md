---
{
  "articleId": "hc-wordpress-copy-detected-warning",
  "locale": "es",
  "revision": 1,
  "title": "Responde al aviso de copia detectada de WordPress",
  "summary": "Resuelve el aviso de copia detectada en WordPress: identifica el clon, detén nuevas copias de seguridad y conecta la instalación que deba continuar.",
  "category": "integrations",
  "articleSlug": "wordpress-copy-detected-warning",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/api/src/pages/api/wp/sites/[id]/heartbeat.ts, apps/api/src/pages/api/wp/backups/index.ts, apps/wordpress/src/Wp/Connector.php, apps/web/src/pages/integrations/wordpress.tsx, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php. No se probó en producción «Responde al aviso de copia detectada de WordPress». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "aviso de copia detectada WordPress",
    "detalles de copias de seguridad WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "292a0612b7b9bf3f6210f9109ce9189ea92ac26f0dffb307a435c4beaf64c7a9"
}
---
dosya identifica la instalación de WordPress por una huella del sitio guardada. Si la misma credencial comunica otra URL del sitio o de inicio, el servicio marca la conexión como **Copia detectada, comprueba el sitio**. Impide que un clon escriba sin avisar en la cadena de copias de seguridad del sitio original.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" alt="Cuatro paneles: anota la fila de copia detectada, distingue el original y el clon, desconecta la credencial copiada y verifica una carpeta aparte para el sitio deseado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: anota la fila de copia detectada, distingue el original y el clon, desconecta la credencial copiada y verifica una carpeta aparte para el sitio deseado. <a class="workflow-map-full" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En dosya, abre **Integraciones → WordPress** y anota la fila **Copia detectada, comprueba el sitio**. Guarda nombre del sitio, URL, espacio de trabajo y última copia de seguridad antes de cambiar cualquier instalación.
2. Averigua si la URL cambió por una migración intencionada, un clon de pruebas o una copia inesperada de la base de datos. No dejes la misma clave de sitio guardada en ambas instalaciones.
3. Pausa las copias programadas en la copia que no deba tener la conexión. Un sitio que se sospecha que es un clon puede informar del estado y completar una copia ya en curso. La API rechaza el registro de cualquier copia nueva.
4. En la instalación que deba continuar, abre **dosya Backup → dosya** y desconecta la credencial copiada si aún se puede leer. Las copias de seguridad guardadas en dosya se conservan.
5. Elige **Connect again**, aprueba el espacio de trabajo deseado y deja que se cree una conexión restringida nueva. Puede crear una carpeta de sitio con un sufijo nuevo. No combina la cadena anterior.
6. Haz una copia manual en la instalación deseada. Verifica su nueva fila de sitio y carpeta. Solo tras confirmar la nueva copia, conserva o quita por separado la conexión del sitio anterior.

El aviso de copia protege la identidad de la credencial. No prueba que haya sido comprometida. Si la copia fue inesperada, conserva ambas URL y las fechas de las últimas operaciones correctas.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Responde al aviso de copia detectada de WordPress»: página del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Responde al aviso de copia detectada de WordPress»: página del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Solo la instalación de WordPress deseada registra nuevas copias de seguridad con su nueva credencial. Las copias remotas anteriores siguen en su carpeta original. La conexión nueva empieza su propia cadena y no añade datos del clon al registro anterior sin avisar.

## Guías relacionadas

- [Gestiona copias de seguridad WordPress](/integrations/wordpress-backups)
- [Ve el estado de las copias de seguridad](/integrations/wordpress-review-backup-status)
