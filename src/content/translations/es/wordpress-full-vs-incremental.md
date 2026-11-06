---
{
  "articleId": "hc-wordpress-full-vs-incremental",
  "locale": "es",
  "revision": 1,
  "title": "Conoce las copias de seguridad de WordPress completas e incrementales",
  "summary": "Distingue copias de seguridad de WordPress completas e incrementales, conoce sus dependencias y por qué una ejecución válida posterior puede volver a ser completa.",
  "category": "integrations",
  "articleSlug": "wordpress-full-vs-incremental",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts. No se probó en producción «Conoce las copias de seguridad de WordPress completas e incrementales». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress completa o incremental",
    "detalles de copias de seguridad WordPress",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f47366e7dee2ad56cf70fd703578bfe1d58cda4b37f4778380693bb9fbc3fb70"
}
---
Una copia de seguridad completa escribe todo el contenido de base de datos y archivos elegido. Una incremental puede reutilizar filas sin cambios de volúmenes ya guardados y solo escribe los datos modificados. Depende de las copias que referencia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" alt="Cuatro paneles: compara tareas completadas, distingue bytes nuevos y tamaño de restauración, conserva la cadena de referencias y lee por qué se impide borrar una copia de seguridad con dependientes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: compara tareas completadas, distingue bytes nuevos y tamaño de restauración, conserva la cadena de referencias y lee por qué se impide borrar una copia de seguridad con dependientes. <a class="workflow-map-full" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **dosya Backup → Backups** y compara las columnas **Type**, **Contents**, **Size** y **Stored** de dos tareas completadas.
2. Lee la indicación de contenido de una fila incremental, como **incremental, 38 MB new**. El tamaño principal corresponde al conjunto de restauración; la indicación muestra la parte recién escrita.
3. La primera copia de seguridad conectada será completa. También lo son las de solo base de datos, solo locales y sin manifiesto remoto anterior utilizable.
4. Para una incremental, el complemento debe seguir viendo la copia anterior y cada copia referenciada como subida o verificada, encontrar sus volúmenes locales y mantener una base completa con menos de 30 días de antigüedad.
5. Si dosya no puede listar copias anteriores, la fila nueva registra **dosya could not be reached to check the earlier backups, so this backup is a full one.** Si la cadena supera el máximo de referencias, vuelve a empezar con una completa.
6. Antes de borrar una base, revisa por qué se impide la acción. La lista desactiva borrar e indica cuántas copias más recientes dependen de esa fila. Borra primero las dependientes solo si quieres quitar la cadena.

El alcance y el tipo de copia de seguridad son distintos. **Database**, **Files** y **Database + files** indican el contenido. Completa o incremental indica si los volúmenes guardados reutilizan datos anteriores.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Referencia de «Conoce las copias de seguridad de WordPress completas e incrementales»: página del complemento WordPress de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Conoce las copias de seguridad de WordPress completas e incrementales»: página del complemento WordPress de dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada fila identifica el tipo efectivo de copia de seguridad y los bytes recién guardados. Volver a una copia completa genera una copia válida e independiente. Una incremental solo se restaura si se conserva toda su cadena local y remota referenciada.

## Guías relacionadas

- [Gestiona copias de seguridad WordPress](/integrations/wordpress-backups)
- [Ve el estado de las copias de seguridad](/integrations/wordpress-review-backup-status)
