---
{
  "articleId": "hc-restore-folder-tree",
  "locale": "es",
  "revision": 1,
  "title": "Restaura un árbol de carpetas eliminado",
  "summary": "Restaura un árbol de carpetas bajo su padre original o en la raíz del espacio de trabajo. Conoce el cambio de nombre automático por conflictos y verifica cada hijo recuperado.",
  "category": "files",
  "articleSlug": "restore-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/lib/folder-trash.unit.test.ts y pruebas de restauración de carpetas. No se probó el comportamiento en producción durante esta actualización.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "restaurar árbol de carpetas",
    "papelera y restauración",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "24f0bcdb938c26e57c9a319f8756ca3a1b0089756635d12839200b08e2b1b5f8"
}
---
Restaurar una raíz de papelera devuelve las filas de carpetas y los archivos incluidos en aquel borrado. dosya conserva las relaciones anidadas y resuelve el padre y el nombre actuales de la raíz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" alt="Restauración de carpetas de dosya: elige la raíz de papelera, resuelve el padre y el nombre y recupera el árbol anidado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La restauración recupera toda la rama original a la vez. Si hace falta, usa la raíz del espacio de trabajo o un nombre numerado para la carpeta raíz. <a class="workflow-map-full" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre **Eliminado** en el espacio de trabajo donde se borró la carpeta. Cada espacio de trabajo tiene su papelera.
- Se usan los permisos de borrado: el creador necesita `delete_own_files`. Para restaurar la carpeta de otro miembro, `delete_any_file`.
- Elige la raíz de papelera, no un descendiente eliminado con ella. Solicitar ese descendiente devuelve **This folder was deleted as part of another folder - restore that one instead**.
- La eliminación definitiva no permite recuperación. Si la raíz ya no está en los eliminados tras completarse, este proceso no la restaura.

## Pasos

1. En **Eliminado**, busca la raíz y elige **Restaurar** en el menú o la barra de selección.
2. Espera a **Restaurado**. La web incluye el nombre resuelto y avisa si vuelve a la raíz del espacio de trabajo.
3. Abre el padre original. Si sigue activo, busca allí la carpeta restaurada.
4. Si el padre está eliminado o no existe, busca la carpeta en la raíz del espacio de trabajo.
5. Si otra carpeta hermana activa ya tenía el nombre, busca `name (2)`, `name (3)` u otros sufijos disponibles.
6. Abre la raíz, recorre carpetas anidadas representativas y abre archivos de muestra. Compara los recuentos con lo esperado del árbol eliminado.
7. Vuelve a compartir lo que aún necesites. Los enlaces revocados al borrar siguen revocados tras restaurar.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados de dosya con Restaurar en la raíz de un árbol de carpetas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Elige la raíz que representa el borrado. Los hijos de ese árbol no se pueden restaurar por separado. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La carpeta y cada fila marcada por esa raíz vuelven a la navegación activa en una operación. El uso de almacenamiento no aumenta: los bytes de papelera nunca dejaron de contar. Se conservan los ajustes de ocultación y las relaciones con padres anidados. Solo la raíz puede recibir otro padre o un nombre sin conflicto.

## Solución de problemas

- **«You don’t have permission to restore this folder.»** Usa una cuenta cuyo rol tenga el permiso de borrado propio o ajeno que corresponda.
- **La carpeta restaurada está en la raíz.** Su padre original no está activo. El aviso web indica que volvió a la raíz del espacio de trabajo. Muévela tras restaurar o recrear el padre.
- **El nombre ha cambiado.** Otra carpeta hermana tenía el original. dosya elige el primer sufijo numerado disponible hasta `(99)` y después usa una marca de tiempo si hace falta.
- **Un bloqueo de copia de seguridad de WordPress rechaza el destino.** El padre activo original está protegido. Resuelve ese estado antes de reintentar.
- **Solo vuelve parte del contenido esperado.** Se recuperan exactamente los archivos y carpetas eliminados con esa raíz. Los borrados antes por separado tienen sus propias entradas y se restauran aparte.
- **El segundo intento dice que la carpeta no está en la papelera.** La primera solicitud ya la activó. Actualiza Archivos en vez de enviarla otra vez.

## Guías relacionadas

- [Restaura elementos eliminados](/files/restore-deleted)
- [Elimina archivos definitivamente](/files/permanently-delete-files)
