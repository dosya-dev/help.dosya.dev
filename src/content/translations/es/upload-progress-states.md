---
{
  "articleId": "hc-upload-states",
  "locale": "es",
  "revision": 1,
  "title": "Comprende el progreso y los estados de las subidas",
  "summary": "Consulta los estados En cola, Subiendo, Hecho, Error, Interrumpido y Cancelado y elige la acción adecuada para la transferencia actual.",
  "category": "uploading",
  "articleSlug": "progress-and-states",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/lib/upload-types.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-scheduler.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/components/uploads/upload-dock.tsx y apps/web/src/pages/uploads.tsx. Se verificaron los seis estados web, las etiquetas y acciones exactas de las filas, el progreso activo ponderado por bytes, los tres archivos simultáneos por defecto y el máximo de cinco, el ajuste al límite del espacio de trabajo, la espera de tres segundos por simultaneidad, Quitar completadas y la restauración tras recargar. Se inspeccionaron ambas imágenes; no se cambió ningún recurso.",
  "related": [
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "progreso de subida",
    "estado de subida",
    "subida en cola",
    "subiendo",
    "Hecho",
    "Error de subida",
    "Interrumpido",
    "Cancelado",
    "Reanudar",
    "Reintentar"
  ],
  "sourceRevision": 2,
  "sourceHash": "1c4239a40a93b30e538e4305a4c5319d65bcd7aaacf9310d77f6cd5d0e2dd2c1"
}
---
Usa el estado actual de una subida para decidir qué hacer. **En cola** espera un turno de transferencia; **Subiendo** mueve datos; **Hecho** indica que ha terminado; **Error** requiere corregir la causa; **Interrumpido** exige volver a elegir el original y **Cancelado** indica una detención deliberada.

La cola web actual de dosya usa **Interrumpido**, no «Paused», cuando una transferencia pierde su archivo de origen del navegador tras recargar o una interrupción similar. Sigue la etiqueta y la acción de tu aplicación. Las versiones de escritorio o móvil pueden mostrar otros controles de transferencia.

## Antes de empezar

- Abre **Subidas** en el espacio de trabajo activo y despliega la pequeña lista de subidas de la esquina inferior derecha si está plegada.
- Identifica el nombre y el destino exactos. Los nombres parecidos pueden corresponder a intentos distintos.
- Conserva el archivo de origen disponible y sin cambios hasta verificar **Hecho** en Archivos.
- No borres una fila fallida, interrumpida o cancelada hasta anotar su mensaje y revisar el destino.

## Pasos: consultar el estado actual

1. Busca el archivo en **Cola de subida** o en la lista de subidas de la esquina inferior derecha.
2. Consulta **En cola**, **Subiendo**, **Hecho**, **Error**, **Interrumpido** o **Cancelado** en la tabla siguiente.
3. Lee juntos el nombre, los bytes transferidos, el porcentaje y el mensaje. Un encabezado como **Subiendo 1/6 · 43 %** calcula el porcentaje con los bytes de los elementos activos; no es una media simple de todas las filas.
4. Usa solo la acción de esa fila: espera, Cancelar, Reintentar, Reanudar, Ver archivo o Ir a la ubicación.
5. Tras cualquier recuperación, espera a **Hecho** y revisa el archivo guardado.

| Estado web | Significado | Acción adecuada |
| --- | --- | --- |
| **En cola** | Espera al planificador, un turno de transferencia o una espera temporal por simultaneidad. | Mantén la pestaña abierta y deja que terminen las subidas activas. |
| **Subiendo** | dosya está transfiriendo el archivo. El porcentaje, los bytes y la velocidad pueden variar. | Mantén la pestaña y el dispositivo activos. Cancela solo si quieres detener este intento. |
| **Hecho** | El servicio ha completado esta subida. | Usa **Ver archivo** o **Ir a la ubicación** y comprueba la copia de destino. |
| **Error** | El intento ha fallado por la causa indicada. | Lee y corrige la causa. Usa **Reintentar** si el original sigue disponible. |
| **Interrumpido** | La fila conservada ya no tiene acceso directo al original en el navegador, a menudo tras recargar. | Elige **Reanudar** y vuelve a seleccionar el original sin cambios. |
| **Cancelado** | Un usuario detuvo el intento y el navegador descartó su referencia al original. | Busca una copia completada en Archivos. Inicia una fila nueva si aún necesitas el archivo. |

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Página de subida de dosya con ejemplos ficticios de estados Subiendo, En cola, Hecho, Error, Interrumpido y Cancelado." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La interfaz web actual distingue seis estados. Lee el nombre y el mensaje de cada archivo antes de usar Reintentar, Reanudar o Cancelar. Todos los ejemplos de esta captura son datos locales de prueba controlados. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: seguir un lote en curso

1. Deja que sigan las filas **Subiendo** mientras avancen sus bytes o su porcentaje.
2. Deja que las filas **En cola** esperen a las activas. **Opciones de subida → Subidas simultáneas** usa 3 por defecto, ofrece de 1 a 5 y se reduce automáticamente si el espacio de trabajo impone un máximo menor.
3. Puedes ir a otra página de dosya; la lista de la esquina inferior derecha sigue disponible. Mantén la pestaña abierta y evita recargar mientras haya trabajo activo.
4. Si el servidor indica que el espacio de trabajo ya tiene subidas en curso, la cola web espera 3 segundos y reintenta hasta cinco veces antes de mostrar un error. Deja la fila en cola durante esa espera controlada.
5. Si una fila pasa a **Error**, lee su mensaje. Los demás archivos pueden seguir y no debes reiniciarlos automáticamente.
6. Si al recargar una fila queda en **Interrumpido**, elige **Reanudar** y selecciona en tu dispositivo el archivo con el mismo nombre y tamaño. Esa comprobación ayuda a localizar el original, pero no demuestra que el contenido sea idéntico.
7. Espera hasta que cada fila necesaria indique **Hecho** o tenga una excepción que entiendas con claridad.

## Pasos: confirmar la finalización

1. Elige **Ver archivo** junto a una fila con estado Hecho o **Ir a la ubicación** para abrir su carpeta.
2. Comprueba el espacio de trabajo activo, la carpeta, el nombre y el tamaño en **Archivos**.
3. Abre o descarga el archivo con estado **Hecho** y haz las comprobaciones de integridad que requiera tu trabajo.
4. Usa **Quitar completadas** solo después de verificarlo. Limpia el historial de la cola sin eliminar los archivos subidos.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Fila completada de la cola de subida de dosya, con estado Hecho y acciones para ver el archivo o ir a su ubicación y comprobarlo." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Hecho</strong> es el resultado de transferencia que debes buscar. Usa las acciones de destino para revisar el archivo guardado antes de borrar la fila. <a href="/screenshots/upload-completed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Distingues si un archivo espera, se transfiere, ha terminado, ha fallado, se puede recuperar o se ha detenido deliberadamente. Usas la acción de la fila afectada y verificas un elemento con estado Hecho en su destino, en lugar de reiniciar todo el lote.

## Límites del indicador de progreso

- El progreso corresponde al intento de transferencia actual. No sustituye la comprobación del archivo de destino.
- El porcentaje, los bytes transferidos y la velocidad pueden actualizarse a intervalos distintos. Una breve pausa en la cifra no demuestra por sí sola un fallo.
- El encabezado del lote resume varios archivos. Puede mostrar una subida activa mientras otra fila está en cola, completada o fallida.
- El historial conserva como máximo las 50 filas más recientes en el navegador. **Quitar completadas** quita las completadas, fallidas y canceladas, y conserva las que están en cola, subiendo o interrumpidas.
- Las aplicaciones web, de escritorio y móviles pueden tener diseños o etiquetas distintos. Estas instrucciones describen la aplicación web actual en inglés.

## Solución de problemas

**Un archivo sigue En cola cuando otros ya han terminado.** Revisa todas las filas activas y el límite de simultaneidad del espacio de trabajo. Un rechazo temporal puede dejar el elemento fuera de la cola ejecutable durante 3 segundos. Si fallan cinco reintentos controlados, pasa a Error.

**El porcentaje no avanza.** Comprueba si cambian los bytes o la velocidad y si hay conexión. Dale tiempo a la solicitud activa para completar su parte actual. Si pasa a Error, analiza ese mensaje antes de añadir un duplicado.

**La página indica Error.** Resuelve la causa indicada de red, almacenamiento, permisos, destino o tipo de archivo y elige Reintentar. Consulta [Soluciona una subida con error](/troubleshooting/failed-upload).

**La página indica Interrumpido.** Despliega la lista de subidas de la esquina inferior derecha y elige Reanudar. Vuelve a seleccionar el archivo original sin cambios. Los [detalles de recuperación de red](/uploading/upload-resume-after-network) explican cuándo dosya puede reutilizar partes y cuándo reinicia.

**La página indica Cancelado, pero aún necesitas el archivo.** Revisa Archivos primero. Si no hay una copia completada, añade de nuevo el original como otra subida. Un intento cancelado no tiene la acción Reanudar.

**Una fila indica Hecho, pero no encuentras el archivo.** Usa **Ver archivo** o **Ir a la ubicación** en esa fila y confirma el espacio de trabajo. La subida conserva el destino elegido al añadir ese intento. Cambiar después la carpeta afecta a los elementos nuevos.

## Preguntas frecuentes

### ¿Puedes usar otra página de dosya durante una subida?

Sí. Las subidas de la lista global pueden continuar mientras navegas por la aplicación web. Mantén la pestaña abierta y el dispositivo despierto.

### ¿Por qué queda una subida pendiente cuando otro archivo parece completado?

Puede que la solicitud anterior aún esté liberando su turno, que haya otro elemento activo o que el espacio de trabajo imponga un límite menor de simultaneidad. Revisa todas las filas y deja pasar una breve transición antes de dar por bloqueado el elemento en cola.

### ¿Interrumpido es lo mismo que Cancelado?

No. Interrumpido puede ofrecer **Reanudar** al volver a elegir el original. Cancelado registra una detención deliberada. Empieza otra subida si no hay una copia completada.

## Guías relacionadas

- [Subir archivos y carpetas](/uploading/files-and-folders)
- [Subir archivos grandes con almacenamiento disponible](/uploading/large-files)
- [Solucionar una subida con error](/troubleshooting/failed-upload)
- [Cancelar una subida de forma segura](/uploading/cancel-upload)
