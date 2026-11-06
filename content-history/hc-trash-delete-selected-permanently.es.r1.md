---
{
  "articleId": "hc-trash-delete-selected-permanently",
  "locale": "es",
  "revision": 1,
  "title": "Elimina definitivamente los elementos de prueba seleccionados",
  "summary": "Elimina definitivamente las raíces de papelera seleccionadas, comprende el progreso y la cancelación de carpetas, verifica resultados parciales y confirma que no hay recuperación.",
  "category": "files",
  "articleSlug": "trash-delete-selected-permanently",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts y apps/api/src/lib/files/purge.ts el 2026-10-14. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "papelera eliminar selección definitivamente",
    "Conservación y limpieza de elementos eliminados",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0080d47ac0b0a8ea8ceb3c83e30dd897288a539b29e9d71d8095dc60d3f1cb0"
}
---
**Eliminar permanentemente** borra las raíces de papelera elegidas y sus bytes almacenados. Es irreversible. Una carpeta grande puede vaciarse en varias solicitudes limitadas antes de desaparecer su fila.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: elige raíces de papelera, lee el aviso irreversible, sigue la eliminación definitiva y revisa resultados completos o parciales." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa destaca la confirmación irreversible y el posible progreso parcial al vaciar carpetas. <a class="workflow-map-full" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos** y elige **Eliminado**. Confirma que cada fila sea un elemento eliminado de nivel superior. Los descendientes borrados con una carpeta se gestionan desde el padre.
2. Selecciona archivos y carpetas prescindibles. Compara los recuentos separados de la confirmación y observa cualquier recuento de vídeos asociados a fotos en directo.
3. Elige **Eliminar permanentemente**. Lee `No se puede deshacer.` Se elimina definitivamente todo lo que queda dentro de una carpeta elegida.
4. Confirma **Eliminar permanentemente** una vez. Los archivos se eliminan con concurrencia limitada. Las carpetas pueden mostrar `N archivos eliminados hasta ahora…` mientras continúan las pasadas del servidor.
5. Para detener un lote largo, usa la cancelación del diálogo de progreso. Las solicitudes en curso pueden completarse. Una carpeta vaciada a medias sigue entre los eliminados.
6. Lee el resultado antes de seleccionar más. Distingue los elementos completados, los errores, carpetas incompletas y archivos ya borrados antes de un error o cancelación.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados con una carpeta de una campaña retirada, un archivo ZIP y un PNG del renderizador bajo el aviso de almacenamiento." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Los eliminados siguen visibles y cuentan en el almacenamiento hasta completarse esta eliminación definitiva. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Rechazos habituales.** Pueden impedir el borrado los archivos o descendientes bloqueados, la visibilidad de ocultos, la falta de permiso, una carpeta borrada con otra o un miembro limitado a una carpeta interior. En ese último caso, cambia su acceso a carpetas antes de reintentar.

## Resultado esperado

Las filas de archivos cuyo borrado se ha completado y las carpetas raíz vaciadas salen de los eliminados y no se restauran. Las raíces canceladas, incompletas o rechazadas siguen visibles con lo que queda dentro para revisar su resultado exacto.

## Guías relacionadas

- [Revisa las entradas eliminadas](/files/review-deleted-items)
- [Restaura un elemento en su lugar](/files/restore-deleted)
