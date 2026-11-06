---
{
  "articleId": "hc-workspace-storage-verify-cleanup",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba el almacenamiento después de limpiar",
  "summary": "Confirma que la eliminación definitiva libera almacenamiento del espacio de trabajo. Distingue la papelera y coteja los bytes teniendo en cuenta las versiones y la actividad simultánea.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-verify-cleanup",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/api/src/lib/files/purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/files/prune-versions.ts, apps/web/src/pages/dashboard.tsx y apps/api/src/lib/upload/measured-quota.ts. No se eliminó ningún archivo de producción.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "comprobar almacenamiento del espacio de trabajo tras limpiar",
    "controles de almacenamiento del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "b517d8b947873c2755977a7a7b4c9e612a502cf18f0a749426800ac81a224986"
}
---
Mover un archivo a la papelera no reduce `storage_used_bytes`. La capacidad solo se recupera al eliminar definitivamente el objeto guardado y las versiones contabilizadas. Es irreversible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" alt="Limpieza en cuatro pasos: uso inicial, almacenamiento sin cambios tras mover a la papelera, eliminación definitiva irreversible y cotejo de bytes actualizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anota el uso inicial, elimina definitivamente solo las entradas de la papelera que hayas revisado y coteja los totales actualizados con los bytes eliminados y los cambios simultáneos. <a class="workflow-map-full" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Selecciona solo elementos prescindibles y anota el tamaño de archivos y sus versiones antes de actuar.
- Pausa o ten en cuenta las subidas, copias, importaciones y versiones nuevas durante la medición.
- La eliminación definitiva no permite restaurar el archivo, sus versiones, el contexto de uso compartido, los comentarios ni el historial relacionado.

## Pasos

1. Abre la vista de almacenamiento del espacio de trabajo de destino y anota los bytes usados antes de limpiar.
2. Mueve el elemento elegido a la papelera y confirma que el uso no baja todavía.
3. Revisa de nuevo la selección de la papelera, incluidas las carpetas y todos sus archivos o versiones guardadas.
4. Elige la acción para eliminar definitivamente o vaciar la papelera y confirma el aviso sobre la eliminación irreversible.
5. Espera a que terminen la eliminación y la actualización del contador. Actualiza las vistas del espacio de trabajo y de la cuenta.
6. Resta el nuevo valor del inicial y coteja el resultado con los bytes eliminados y los cambios de almacenamiento simultáneos.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referencia de «Comprueba el almacenamiento después de limpiar»: desglose de dosya con capacidad usada y disponible del espacio de trabajo." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Comprueba el almacenamiento después de limpiar»: desglose de dosya con capacidad usada y disponible del espacio de trabajo. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué libera capacidad

La papelera conserva el contenido para recuperarlo, por lo que sigue contando. La eliminación definitiva quita los objetos guardados, los registros de archivos y las versiones pertinentes. Después descuenta sus bytes del contador sin dejarlo por debajo de cero. La depuración de versiones por retención también puede liberar bytes aparte.

El total puede estar redondeado. Los valores orientativos de cuota en caché pueden retrasarse hasta unos 60 segundos. Usa tamaños exactos y un periodo de prueba sin actividad para comparar con precisión.

## Resultado esperado

El contador de uso no cambia al mover a la papelera. Solo baja tras eliminar definitivamente y la diferencia medida se explica por las versiones eliminadas y las escrituras simultáneas.

## Solución de problemas

**El uso no ha cambiado.** Confirma que el elemento se ha eliminado definitivamente y no sigue en la papelera. Actualiza cuando venza la caché de la cuota.

**La reducción es menor que el tamaño visible del archivo.** Comprueba si quedan versiones o contenido de carpetas y si se han producido subidas nuevas.

**La reducción es mayor de lo previsto.** Puede haber coincidido con la depuración de versiones o la limpieza de otro administrador. Usa las fechas de actividad y los registros exactos de elementos.

## Guías relacionadas

- [Revisa la asignación de almacenamiento](/workspaces/storage-allocation)
- [Entiende el uso de almacenamiento](/uploading/storage-usage)
