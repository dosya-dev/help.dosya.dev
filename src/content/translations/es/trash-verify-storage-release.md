---
{
  "articleId": "hc-trash-verify-storage-release",
  "locale": "es",
  "revision": 1,
  "title": "Verifica el almacenamiento tras la eliminación definitiva",
  "summary": "Confirma que la papelera usa cuota, elimina definitivamente un elemento conocido, deja que se invalide la caché de cuota de 60 segundos y verifica los bytes liberados.",
  "category": "files",
  "articleSlug": "trash-verify-storage-release",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts y apps/api/src/lib/files/purge.ts el 2026-10-14. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "papelera verificar almacenamiento liberado",
    "Conservación y limpieza de elementos eliminados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9902e4d11586814e0eae042456f9c9bc58e83534eec3de3c25b428293cdbcbc1"
}
---
Mover contenido a los eliminados no reduce `storage_used_bytes`. Solo la eliminación definitiva completada retira los bytes de archivos conservados y los descuenta del contador del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: anota el almacenamiento, elimina un elemento conocido definitivamente, espera a que acabe y comprueba la cuota liberada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La comprobación del almacenamiento empieza antes de la operación irreversible y tiene en cuenta la cuota mostrada desde la caché. <a class="workflow-map-full" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Anota el almacenamiento del espacio de trabajo y los bytes exactos de un archivo eliminado prescindible. Una carpeta puede sumar muchos descendientes. Un archivo individual permite comprobarlo mejor.
2. Confirma que ya esté en **Eliminado**. El aviso indica: `Los elementos de la papelera siguen ocupando espacio. Elimínalos permanentemente para liberar espacio.`
3. Elige **Eliminar permanentemente**, lee que no se puede deshacer y confirma. No pruebes con la única copia de contenido necesario.
4. Espera al aviso de éxito o resultado parcial. Una carpeta grande puede mostrar progreso aceptado pero incompleto. Deben completarse todas las pasadas para retirar todos sus bytes.
5. Actualiza el almacenamiento tras completar la eliminación definitiva. El servidor invalida la caché de cuota del espacio de trabajo. Si no se invalida, sus valores duran 60 segundos.
6. Compara la nueva cifra teniendo en cuenta subidas, restauraciones, cambios de versión o borrados definitivos simultáneos durante la prueba. Usa los bytes exactos si el redondeo de la interfaz impide ver el cambio.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Página de eliminados: el aviso explica que la papelera ocupa almacenamiento y que hay que eliminar definitivamente para liberar espacio." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El aviso del producto explica la regla de cuota que comprueba esta verificación. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Ten en cuenta el almacenamiento de versiones.** La eliminación definitiva borra la fila y todos los objetos de versiones guardadas del archivo. Puede liberar más que el tamaño de la versión actual mostrado en la lista. Una eliminación de carpeta fallida o cancelada puede haber liberado algunos bytes y dejar el resto en la papelera.

## Resultado esperado

Tras completarse la eliminación definitiva y actualizarse los datos, el almacenamiento contabilizado ya no incluye el archivo ni sus versiones. El borrado recuperable no lo reduce. Los resultados parciales de carpetas solo liberan lo realmente retirado.

## Guías relacionadas

- [Revisa lo que queda en los eliminados](/files/review-deleted-items)
- [Restaura en vez de liberar su almacenamiento](/files/restore-deleted)
