---
{
  "articleId": "hc-trash-retention",
  "locale": "es",
  "revision": 1,
  "title": "Entiende la conservación automática de la papelera",
  "summary": "Conoce el borrado definitivo diario de la papelera en Free y planes de pago, el efecto de cambiar de plan en los plazos y el almacenamiento y cuándo acaba la recuperación.",
  "category": "files",
  "articleSlug": "trash-retention",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas el 14/10/2026: apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.unit.test.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/files/purge.ts, apps/cron/src/index.ts, apps/cron/wrangler.jsonc, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts y apps/api/src/pages/api/folders/[id]/index.ts. Verificados: plazos de 7/30 días del plan efectivo del propietario, limpieza diaria limitada, comprobación de restauraciones concurrentes, borrado de carpetas vacías desde las hojas, cuota, eliminación definitiva manual irreversible y límites de restauración. Solo fuentes y pruebas locales. No se observó el cron en producción.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "conservación en papelera",
    "papelera y restauración",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "16a481ec0ee6894eda964c30d30bc98b50d622af3e8cdc8bac3526d10b8c726e"
}
---
dosya elimina definitivamente la papelera antigua según el plan efectivo del propietario del espacio de trabajo: siete días en Free y 30 en pago. El plazo se cuenta desde `deleted_at` de cada elemento. La eliminación definitiva acaba con la recuperación. No uses la papelera para archivar contenido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-retention-workflow-map-2026-10-14.webp" alt="Conservación en papelera: apta para borrado tras siete días en Free o 30 en pago, limpieza diaria de eliminación definitiva y fin de la restauración." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa el plan efectivo del propietario y la fecha de borrado para estimar cuándo puede eliminarse. Restaura antes de que la limpieza diaria aplicable lo borre definitivamente. <a class="workflow-map-full" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos → Eliminado** en el espacio de trabajo correcto. La entrada lateral exige **Eliminar archivos propios** o **Eliminar cualquier archivo**.
2. En la vista de lista, busca la fecha **Eliminado**. En **Columnas**, activa **Fechas exactas** si la fecha relativa no basta.
3. Averigua el plan efectivo del propietario, incluido el estado de suscripción y periodo de gracia. Si sigue siendo de pago, aplica 30 días. Si se considera Free, siete.
4. Cuenta desde la fecha registrada. El servidor elige filas más antiguas que el límite aplicable. El elemento pasa a ser apto después de los siete o 30 días completos, no al empezar ese día del calendario.
5. Restaura lo necesario antes de ese momento. Elige **Restaurar** en un archivo o raíz de carpeta de papelera. Se mantiene el uso de almacenamiento: esos bytes nunca dejaron de contar.
6. Si necesitas espacio ya y puedes prescindir de los datos, elige **Eliminar permanentemente**. Lee la confirmación y continúa solo si tienes una copia independiente. La eliminación manual puede acabar con la recuperación antes del plazo automático.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista de eliminados de dosya para revisar la fecha de borrado antes del plazo de eliminación según el plan." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La fecha de borrado inicia la conservación. Modificar, subir o ver el archivo no fija la fecha límite de eliminación. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El programador de producción invoca la limpieza diaria de la papelera. Ser apto no garantiza el borrado en un minuto exacto: se procesan lotes limitados, los errores se reintentan después y puede acumularse trabajo. Trata el plazo del plan como el último periodo seguro para restaurar, sin contar con más tiempo de gracia.

El plan se evalúa al limpiar. Una cancelación dentro de su periodo de gracia reconocido sigue siendo de pago. Cuando el propietario pasa efectivamente a Free, su papelera de más de siete días puede borrarse en la siguiente ejecución aunque se eliminara con un plan de pago. Pasar a un plan superior puede aplicar los 30 días a filas aún no borradas definitivamente, pero no recupera objetos ya retirados.

Los archivos se comprueban de nuevo justo antes del borrado. Si una restauración se completa antes y la fila ya no está en la papelera, se omite. La eliminación definitiva borra datos, versiones conservadas y metadatos asociados por el proceso común, reduce el almacenamiento del espacio de trabajo y no recrea enlaces para compartir revocados al borrarlos.

Las carpetas se eliminan después de su contenido. La tarea borra primero las hojas vacías aptas. Un árbol profundo puede desaparecer en varias ejecuciones diarias. Una carpeta asignada como raíz a un miembro se conserva a propósito, sin cambiar su alcance sin avisar. Las claves de API limitadas a carpetas se borran al eliminar definitivamente su carpeta apta.

El aviso actual de eliminados indica que la papelera sigue usando almacenamiento. Si el espacio de trabajo está lleno, esperar a la limpieza automática mantiene la cuota ocupada hasta que la eliminación tenga éxito. La eliminación definitiva manual permite liberar esa cuota antes.

## Resultado esperado

La papelera del propietario Free puede borrarse tras siete días y la de pago tras 30. Una tarea diaria limitada elimina definitivamente el contenido que corresponde. Antes, los miembros autorizados pueden restaurarlo sin sumar un segundo cargo a la cuota.

## Guías relacionadas

- [Restaura elementos eliminados](/files/restore-deleted)
- [Elimina archivos definitivamente](/files/permanently-delete-files)
