---
{
  "articleId": "hc-cancel-upload",
  "locale": "es",
  "revision": 1,
  "title": "Cancela una subida de forma segura",
  "summary": "Detén la subida que quieras cancelar, en cola o activa, revisa las demás transferencias y confirma si ya hay un archivo completo en Archivos.",
  "category": "uploading",
  "articleSlug": "cancel-upload",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14 con apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-persistence.ts, apps/api/src/pages/api/upload/[sessionId].ts, apps/api/src/lib/upload/stale-multiparts.ts y pruebas específicas de cancelación, persistencia y sesiones multiparte abandonadas. Las capturas usan transferencias ficticias. No se midieron los tiempos de limpieza en producción. Corrección puntual del periodo de inactividad comprobada el 2026-10-23 con apps/api/src/lib/upload/stale-multiparts.ts y apps/api/src/lib/repo/repo-d1/sessions.ts: la limpieza multiparte usa la actividad updated_at de la sesión, incluidas partes escritas, rechazos y solicitudes de finalización, tras 24 horas de inactividad. Se mantienen el umbral de 10 minutos para sesiones no iniciadas y el ciclo de vida del contenedor de objetos de 7 días como último recurso. La fecha de revisión completa y las capturas mantienen su alcance original. No se ejecutó ninguna limpieza ni subida en producción.",
  "related": [
    "hc-upload-states",
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload"
  ],
  "keywords": [
    "cancelar subida",
    "detener subida",
    "Cancelado",
    "cola de subida",
    "subida parcial",
    "archivo completado",
    "borrar historial de subidas"
  ],
  "sourceRevision": 3,
  "sourceHash": "f59e78f4cc36a2ec01bcfecb089d5790d575fde60ea3fb22d84d9e34f09918b7"
}
---
Cancela una fila **En cola** o **Subiendo** desde la lista de subidas de la esquina inferior derecha. La X muestra **Cancelar** al pasar el cursor. Al hacer clic derecho en la fila aparece **Cancelar subida**. Ambas acciones son inmediatas y no piden confirmación. Comprueba primero el nombre del archivo.

Cancelar un intento no elimina un archivo que ya haya llegado a **Hecho** ni cancela las otras filas. Revisa **Archivos** después para saber qué se ha guardado realmente.

## Antes de empezar

- Confirma el espacio de trabajo activo y el destino previsto.
- Lee el nombre, el tamaño y el estado exactos. Los nombres parecidos pueden corresponder a una copia anterior completada y a otro intento.
- Conserva el archivo de origen si puedes necesitar subirlo después. Cancelar descarta la referencia del navegador a ese original y la fila ya no podrá usar **Reanudar**.
- Deja que continúen los archivos que aún necesitas. Cancelar afecta a la fila seleccionada: elige con cuidado.

## Pasos: cancelar una subida

1. Despliega la lista de subidas de la esquina inferior derecha de la aplicación web.
2. Busca la fila exacta. Un elemento activo muestra el progreso y un control X. También puedes cancelar un elemento en cola antes de que empiece.
3. Selecciona la X de la fila, etiquetada **Cancelar**, o haz clic derecho en ella y elige **Cancelar subida**.
4. La acción se aplica de inmediato. La interfaz web actual no pide confirmación.
5. Confirma que la fila elegida pasa a **Cancelado**. Comprueba que las demás filas activas, en cola y Hecho conservan sus estados.

<figure class="help-screenshot">
  <a href="/screenshots/upload-cancel-control-2026-10-12.webp"><img src="/screenshots/upload-cancel-control-2026-10-12.webp" alt="Lista de subidas de dosya con un archivo comprimido activo seleccionado y su menú contextual con la acción de cancelar la subida." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Comprueba el nombre antes de elegir <strong>Cancelar subida</strong>. La aplicación web actual no pide confirmación. El archivo comprimido y la imagen completada son datos locales ficticios. <a href="/screenshots/upload-cancel-control-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: comprobar el resultado

1. Confirma **Cancelado** en la fila prevista. Si sigue Subiendo, asegúrate de haber usado su propio control.
2. Revisa las demás transferencias. Una fila completada debe seguir en **Hecho**, y otro archivo activo o en cola debe continuar en su estado.
3. Abre **Archivos** y revisa el destino previsto. Cancelar detiene las solicitudes del navegador, pero un archivo que acabó justo antes puede figurar ya como completado.
4. Si ya existe un archivo con el mismo nombre, compara su tamaño, fecha de modificación, versión o contenido. Puede ser una copia anterior completada y no el intento que acabas de cancelar.
5. Si aún necesitas el archivo cancelado y no hay ninguna copia completada y verificada, inicia otra subida desde el original sin cambios.

<figure class="help-screenshot">
  <a href="/screenshots/upload-canceled-result-2026-10-12.webp"><img src="/screenshots/upload-canceled-result-2026-10-12.webp" alt="Lista de subidas de dosya tras cancelar: el archivo comprimido está cancelado y otra imagen sigue completada." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>El archivo comprimido seleccionado está <strong>Cancelado</strong>; la otra imagen sigue en <strong>Hecho</strong>. La cancelación afecta a una transferencia. Revisa Archivos para saber qué archivos se han completado. <a href="/screenshots/upload-canceled-result-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: limpia la cola solo tras revisar Archivos

1. Anota los errores o estados que aún necesites.
2. Verifica los archivos completados con **Ver archivo**, **Ir a la ubicación** o Archivos.
3. Usa **Quitar completadas** en la página de subida o **Borrar** en el panel solo para quitar filas con estado final. Estos controles quitan las completadas, fallidas y canceladas, y dejan visibles las que están en cola, subiendo o interrumpidas.
4. Elimina un archivo completado que no quieras desde **Archivos** con la acción habitual del archivo. Borrar su fila de subida no elimina el objeto guardado.

## Resultado esperado

El intento activo o en cola elegido pasa a **Cancelado** y las demás transferencias conservan sus estados. Archivos contiene solo las copias que se completaron por separado. Si aún necesitas el archivo cancelado, inicia otro intento desde el original tras comprobar si ya hay una copia completada.

## Límites y limpieza

- **Cancelar** aborta todas las solicitudes activas de transferencia de bytes del archivo seleccionado, incluidas las partes multiparte simultáneas. Las demás filas tienen sus propias solicitudes y continúan.
- Un archivo que ya indica **Hecho** está completado y no se puede deshacer con Cancelar. Elimínalo desde Archivos si quieres quitarlo.
- No uses la presencia o ausencia de filas como inventario del almacenamiento. Revisa Archivos, las versiones y la papelera según corresponda.
- Las partes multiparte incompletas no son un archivo completo en la nube y se limpian por separado. Una sesión cuya primera parte nunca llegó se considera abandonada tras **10 minutos**. Una vez iniciada una sesión multiparte, puede entrar en la limpieza de la aplicación tras **24 horas** de inactividad desde su última actividad. Las partes, los rechazos y las solicitudes de finalización pueden actualizar ese momento. El ciclo de vida de **7 días** del contenedor de objetos sigue siendo el último recurso de limpieza. Estos plazos no garantizan una reducción inmediata en el panel.
- Borrar el historial solo cambia la vista local. No cancela una transferencia activa, no elimina un archivo completado ni demuestra que se hayan liberado los datos parciales.
- Cancelar es irreversible para ese intento. Si aún necesitas el contenido, crea otra subida tras confirmar que no exista una copia completa ni una versión nueva no deseada.

## Solución de problemas

**Has cancelado el archivo equivocado.** Conserva el original y revisa Archivos de inmediato. Si el intento seleccionado no se completó, vuelve a añadir ese original. No reinicies otras filas Hecho.

**El archivo sigue en Archivos.** Puede haberse completado antes de cancelarlo o ser una copia anterior con el mismo nombre. Compara tamaño, fecha, versión y contenido. Si quieres eliminar un archivo completado y verificado, usa su acción en Archivos.

**El almacenamiento disponible no ha cambiado de inmediato.** Las partes completadas y los contadores de uso pueden actualizarse mediante procesos de limpieza distintos. Revisa primero Archivos y Eliminados, recarga cuando paren las transferencias y contacta con soporte indicando la hora de cancelación y el tamaño aproximado si, pasado el periodo de inactividad indicado, la cuota sigue sin cuadrar.

**Cancelado ha desaparecido tras elegir Borrar.** Borrar quita el historial de transferencias de la vista. Revisa Archivos para saber el resultado real. Si no hay una copia completada y necesitas el archivo, inicia otra subida.

**No hay una acción Cancelar.** Un elemento **Hecho** está completado. Una fila con **Error**, **Interrumpido** o **Cancelado** no está transfiriendo. Usa el control disponible: **Reintentar**, **Reanudar** o **Quitar**.

**Otra subida también se ha detenido.** Revisa su propio estado y mensaje. Una pérdida de conexión o el cierre de la página puede interrumpir varias filas, aunque Cancelar solo afecte a una transferencia.

## Preguntas frecuentes

### ¿Puedes cancelar una subida sin detener las demás?

Sí. Cancelar actúa sobre la fila seleccionada. Confirma que las demás continúan o siguen en Hecho tras la acción.

### ¿Se guarda un archivo incompleto al cancelar?

No debes deducir de **Cancelado** que exista un archivo utilizable en la nube. Revisa Archivos: la subida puede completarse justo antes del clic. Las partes multiparte sin completar se limpian por separado y no aparecen como un elemento completado.

### ¿Puedes cancelar un archivo después de que indique Hecho?

No. Hecho significa que la subida se completó. Usa Archivos para revisar o eliminar el archivo guardado.

### ¿Puedes reanudar una subida cancelada?

No. Reanudar corresponde a un intento Interrumpido. Inicia otra subida desde el original si aún necesitas el archivo cancelado.

## Guías relacionadas

- [Comprende el progreso y los estados de las subidas](/uploading/progress-and-states)
- [Subir archivos y carpetas](/uploading/files-and-folders)
- [Subir archivos grandes con almacenamiento disponible](/uploading/large-files)
- [Soluciona una subida con error](/troubleshooting/failed-upload)
