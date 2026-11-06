---
{
  "articleId": "hc-desktop-duplicates-review",
  "locale": "es",
  "revision": 1,
  "title": "Revisa archivos duplicados en la aplicación de escritorio",
  "summary": "Revisa grupos de contenido idéntico por ruta, antigüedad, número de copias y bytes que puedes liberar antes de elegir qué archivos conservar en cada espacio de trabajo.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron la agrupación y visibilidad en `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` y `duplicates.ts`/`lib/duplicates/group.ts` de la API el 2026-10-14. No se consultó el estado del análisis en producción.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "revisar duplicados en escritorio",
    "mapa, duplicados y multimedia de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "cafb083de791f234c616ad05bfb1dd972889415cc5767b13c622c29b290ffa1b"
}
---
Abre **Duplicados** para revisar archivos activos con el mismo resumen de contenido. La agrupación compara contenido, no nombres. Puede incluir archivos con nombres distintos y separar archivos del mismo nombre con datos diferentes.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp" alt="Revisión de duplicados: grupos de contenido idéntico, rutas de carpetas, marcas Más reciente y bytes que puedes liberar." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Inspecciona cada grupo de contenido idéntico y abre sus enlaces de carpetas antes de decidir qué copia conservar. <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- Elige el espacio de trabajo correcto. Los resultados nunca mezclan archivos de varios espacios de trabajo.
- Necesitas acceso a Archivos. Los miembros limitados a carpetas solo ven duplicados de su rama autorizada. Los elementos ocultos que no puedan ver se quitan antes de formar grupos.
- Espera a que acabe el análisis antes de concluir que no hay duplicados. Calcular resúmenes lee el contenido y acaba de forma asíncrona.
- Ten en cuenta el contexto empresarial, legal o de trabajo. Los mismos datos no significan que dos rutas tengan el mismo propósito.

## Pasos

1. Elige **Duplicados** en la navegación de escritorio. El subtítulo indica **Archivos idénticos por su contenido, no por su nombre**.
2. Si aparece **Aún se están analizando N archivos. La lista se irá completando.**, deja la página abierta. Se actualiza cada **15 segundos** mientras haya candidatos pendientes.
3. Lee el resumen: **N grupos duplicados · X por liberar**. El total supone conservar una copia de cada grupo idéntico. Los grupos se ordenan por el mayor espacio que liberar. Se muestran hasta **100 grupos**, aunque los totales abarcan todo el resultado.
4. Compara copias y bytes que liberar en cada tarjeta. Las copias se ordenan de más nuevas a más antiguas y la primera lleva **Más reciente**. Se basa en la creación, no en cuál es correcta o está en la carpeta preferida.
5. Pulsa una ruta como **Raíz del espacio de trabajo** para abrir el archivo en el panel de detalles de Archivos. Confirma el nombre, la persona que lo subió, la ruta y el uso antes de marcarlo.
6. Si procede, pulsa **Seleccionar todos salvo el más reciente**. Selecciona todas las copias que aparecen después de la más nueva en cada grupo mostrado. Revisa cada fila. Usa **Borrar** para quitar la selección sin cambiar archivos.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interfaz de dosya de escritorio para abrir Duplicados en el espacio de trabajo activo e inspeccionar ubicaciones de archivos." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Confirma el espacio de trabajo activo: los grupos solo incluyen los archivos visibles para el miembro allí. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

El analizador actual marca los archivos de más de **256 MiB** como demasiado grandes y no calcula su resumen en esta versión. Los candidatos dejan de reintentarse tras **3 intentos**. Esto puede explicar que archivos que crees idénticos no aparezcan juntos.

## Resultado esperado

Cada tarjeta visible contiene al menos dos archivos activos con el mismo resumen, sus carpetas, antigüedad y espacio que puedes liberar. La selección solo incluye copias que hayas revisado. Ningún archivo cambia hasta pulsar **Eliminar** y confirmar el diálogo de papelera.

**No hay duplicados** indica que no se devuelve ningún grupo de contenido idéntico para los archivos visibles de este miembro. El análisis se activa por espacio de trabajo, pero la página de escritorio no muestra `scan_enabled` de la API: desactivarlo puede parecer un resultado vacío. Si el análisis está pendiente o desactivado, ha agotado los reintentos o ha omitido un archivo por tamaño, el estado vacío no demuestra que se compararan todos los objetos.

## Solución de problemas

**Aparece «No se han podido comprobar los duplicados.»** Pulsa **Reintentar**. Confirma que el espacio de trabajo existe, tu sesión está activa y tu rol permite acceder a Archivos.

**Falta una copia oculta.** La API aplica la visibilidad de elementos ocultos de Archivos antes de agrupar. Pide a un administrador autorizado del espacio de trabajo que la revise. La página de duplicados no revela rutas ocultas.

**Seleccionar todos salvo el más reciente dejó la copia equivocada.** Pulsa **Borrar** y elige filas individuales. La marca se basa en `created_at`. El ID solo sirve para desempatar de forma estable.

**El resumen supera lo visible.** Solo se devuelven los 100 primeros grupos, ordenados por bytes que liberar. Limpia grupos revisados y actualiza para ver los siguientes.

## Guías relacionadas

- [Revisa duplicados exactos](/files/review-duplicates)
- [Restaura archivos eliminados](/files/restore-deleted)
