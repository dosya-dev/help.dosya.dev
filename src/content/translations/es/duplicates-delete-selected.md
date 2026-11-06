---
{
  "articleId": "hc-duplicates-delete-selected",
  "locale": "es",
  "revision": 1,
  "title": "Elimina copias duplicadas seleccionadas",
  "summary": "Selecciona copias exactas, conserva el archivo correcto, interpreta los bytes recuperables y mueve solo duplicados permitidos a la papelera recuperable del espacio de trabajo.",
  "category": "files",
  "articleSlug": "duplicates-delete-selected",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en el código el 14/10/2026 con apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/repo/file-trash-many.ts y apps/web/src/pages/files.tsx. Se verificaron etiquetas, orden por más reciente, límite de 100 grupos, solicitudes de 500 archivos, rechazos por permisos y bloqueos, resultados parciales, eliminación recuperable, revocación de enlaces y conservación del uso de almacenamiento. Solo pruebas del repositorio local; no se eliminaron archivos de producción.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "eliminar duplicados seleccionados",
    "Limpieza de archivos duplicados",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "34254838c77b9051f1f536d88c8fea1bbfc53c64ea2403daf4b75c76d6709181"
}
---
Duplicados agrupa archivos por contenido exacto, pero no decide qué copia importa. Revisa nombres, carpetas, quién los subió y fechas de creación antes de mover nada. **Más reciente** describe el valor más reciente de `created_at`, no el mejor nombre, carpeta preferida ni documento editado más recientemente.

<figure class="help-screenshot"><a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp" alt="Limpieza de duplicados: revisa qué conservar, selecciona copias, comprueba el aviso de todas las copias y verifica su llegada a la papelera." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Decide qué conservar en cada grupo exacto, revisa el aviso de grupos seleccionados por completo y confirma que las copias deseadas salgan del listado activo de archivos. <a href="/screenshots/duplicates-delete-selected-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Duplicados** en el espacio de trabajo correcto. Usa el botón de carpeta de cada candidato para confirmar dónde está; abre su carpeta o **Archivos** si está en la raíz.
2. Selecciona manualmente si carpeta o nombre determinan qué conservar. Para conservar la primera según el orden de creación en un grupo, usa **Seleccionar todos salvo el más reciente** de ese grupo. El control superior lo aplica a todos los grupos visibles.
3. Revisa de nuevo. **Borrar** quita la selección. Puedes seleccionar **Más reciente**; la elección automática no impide eliminar la copia equivocada.
4. Elige **Mover _N_ a la papelera**. La confirmación repite el número de archivos y muestra los bytes recuperables de los grupos seleccionados.
5. Detente si el mensaje rojo dice **En _N_ grupos has seleccionado todas las copias. No quedará ninguna de ellas fuera de la papelera.** Desmarca al menos una por grupo salvo que quieras quitar todas las copias activas.
6. Elige **Mover a la papelera**. El navegador envía hasta 500 ID de archivo por solicitud y divide las selecciones mayores en solicitudes sucesivas. Espera al resultado antes de salir.
7. Abre de nuevo **Duplicados** y **Archivos → Eliminado** para verificar qué se movió. Si funciona, la web indica **Movido a la papelera** y el recuento solicitado.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Grupo de duplicados exactos con casillas, insignia de más reciente, enlaces a carpetas y fechas de cada copia para decidir cuál conservar." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El grupo aporta datos para conservar la copia correcta; unos bytes idénticos no identifican el nombre o ubicación útiles. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La eliminación es recuperable. Las filas salen de las carpetas normales, se revocan sus enlaces directos y los archivos siguen recuperables en **Eliminado** hasta su eliminación definitiva manual o programada. Siguen ocupando almacenamiento. **Esto libera _X_** describe bytes recuperables tras eliminar definitivamente; mover a la papelera no reduce de inmediato el uso del espacio de trabajo.

El servidor aplica el rol a cada archivo. **Eliminar cualquier archivo** abarca toda copia visible; **Eliminar archivos propios**, solo las subidas del miembro actual. Duplicados puede dejar que un miembro con permiso solo para sus archivos seleccione una fila ajena; el aviso de éxito usa el recuento solicitado, no el movido por la API. Verifica siempre la lista tras limpiar copias de varios propietarios.

Se rechaza el lote si algún archivo visible sin eliminar tiene bloqueo propio: `This file is locked and cannot be deleted`. Una carpeta superior con contraseña sin desbloquear lo rechaza con `This file is inside a locked folder. Unlock the folder to delete it.` Un miembro confinado a una carpeta no puede enviar ID fuera de su rama asignada. Los elementos ocultos se excluyen sin aviso para quien no puede verlos.

Si falla un lote posterior de 500 archivos, los anteriores pueden estar ya en la papelera. La página muestra **No se pudo eliminar** y actualiza datos; compara **Eliminado** con los grupos restantes, sin repetir toda la selección. Restaurar recupera las filas, pero no recrea enlaces revocados.

## Resultado esperado

Solo los archivos aceptados por los controles de permisos y protección van a **Eliminado**. Queda al menos una copia revisada por grupo deseado, Duplicados recalcula totales y el almacenamiento del espacio de trabajo solo baja tras la eliminación definitiva.

## Guías relacionadas

- [Revisa duplicados exactos](/files/review-duplicates)
- [Restaura archivos eliminados](/files/restore-deleted)
