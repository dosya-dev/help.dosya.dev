---
{
  "articleId": "hc-version-restore-test",
  "locale": "es",
  "revision": 1,
  "title": "Restaura una versión anterior con una comprobación de seguridad",
  "summary": "Restaura bytes anteriores añadiendo una versión, revisa permisos y bloqueos, comprueba Última versión y conserva el trabajo necesario dentro de los límites de conservación.",
  "category": "files",
  "articleSlug": "version-restore-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts y apps/api/src/pages/api/files/[id]/versions/restore.ts el 2026-10-14. No se consultó producción; revisión pendiente de publicación. Comprobación puntual el 2026-10-23: apps/api/src/pages/api/files/[id]/versions/restore.ts añade versiones al restaurar y apps/api/src/pages/api/internal/files/trim-versions.ts sigue recortando por antigüedad y cantidad. Se limitaron las promesas de recuperación a la conservación real. Se conserva la fecha original de revisión integral; no se actuó en producción.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "prueba de restauración de versión",
    "operaciones del historial de versiones",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "285e9e48b1edcfc594b203ea0cd86019fa808fa6348cfaa45e41323398126ef9"
}
---
Restaurar no rebobina ni borra el historial. dosya comprueba que aún exista el objeto antiguo y crea una versión nueva que apunta a esos bytes, marcada como Última versión.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" alt="Mapa adaptado al tema: previsualizar una fila anterior, pulsar Restaurar, esperar el aviso y comprobar una nueva Última versión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa muestra cómo restaurar añade una entrada sin revertir destructivamente el historial. <a class="workflow-map-full" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Versiones** y previsualiza la candidata. Anota el número, el tamaño, la hora y el contenido antes de hacerla actual.
2. Guarda el trabajo necesario de la Última versión actual. Restaurar correctamente cambia el contenido actual; los bytes anteriores solo se recuperan mientras los conserve el plazo del plan y el máximo de versiones del espacio de trabajo.
3. Comprueba los requisitos: necesitas `upload_files`; el archivo no debe tener bloqueo propio, estar oculto para ti, fuera de tu ámbito de carpeta ni en una copia de seguridad de WordPress bloqueada.
4. Pulsa **Restaurar** en la fila anterior. Se desactiva durante la solicitud; el éxito indica **Restaurado — Se ha restaurado la versión vN.**
5. Espera a que recargue Versiones. Los bytes restaurados aparecen arriba con un número nuevo y **Última versión**. Comprueba que sigan las filas anteriores necesarias: se mantienen los límites de conservación y cantidad.
6. Reabre o actualiza la vista previa y prueba el archivo. Compara el tamaño y el contenido con la versión de origen; si falla la validación, decide si conservarlo o volver a restaurar la versión posterior.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Inspector de Versiones: Restaurar en v2 y v1 bajo una fila v3 Última versión." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Restaurar en una fila anterior crea otra versión superior; no cambia la etiqueta de esa fila antigua a Última versión. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Fallos exactos.** La API puede devolver `Cannot restore versions on a locked file`, `You don't have permission to modify files`, `Version not found` o `Version data no longer exists in storage`. Restaurar también cambia el tamaño y los metadatos de modificación actuales y emite actividad y notificación de versión restaurada.

## Resultado esperado

Un número de versión superior pasa a Última versión y contiene los bytes anteriores elegidos. Restaurar añade una fila en vez de rebobinar el historial; solo puedes volver a otra versión mientras se conserve.

## Guías relacionadas

- [Entiende el inspector de Versiones](/files/version-history)
- [Revisa los detalles del archivo tras restaurar](/files/file-details)
