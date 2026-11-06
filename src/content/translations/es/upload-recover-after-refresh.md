---
{
  "articleId": "hc-upload-recover-after-refresh",
  "locale": "es",
  "revision": 1,
  "title": "Recupera una subida tras recargar el navegador",
  "summary": "Reanuda una subida interrumpida volviendo a elegir el mismo archivo de origen y verifica la copia completada en la nube sin crear duplicados.",
  "category": "uploading",
  "articleSlug": "upload-recover-after-refresh",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14 con apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-persistence.test.ts, apps/web/src/lib/upload-runner.test.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts y pruebas locales específicas. Las capturas conservan archivos de muestra aislados y coinciden con los controles actuales Interrumpido y Hecho. Corrección puntual comprobada el 2026-10-23 con apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts y apps/web/src/pages/uploads.tsx. Se corrigieron las unidades binarias de la subida multiparte y se distinguió el destino original de una fila conservada de las opciones actuales para nuevas filas, donde correspondía. La fecha de revisión completa del artículo y las capturas mantienen su alcance original. No se hizo ninguna subida en producción.",
  "related": [
    "hc-failed-upload",
    "hc-upload-states",
    "hc-cancel-upload"
  ],
  "keywords": [
    "reanudar subida tras recargar",
    "subida interrumpida en el navegador",
    "volver a seleccionar archivo para subir",
    "recuperación de subida de archivos a la nube",
    "cola de subida de dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "c6cc03e3256353d1da9a713bcd11b111eeb8124482a0594ecf9d2767a2be3fee"
}
---
Recargar el navegador conserva los metadatos recientes de la cola en el almacenamiento local, pero la página recargada no puede recuperar automáticamente el permiso para leer el original. dosya cambia las filas que estaban **Subiendo** o **En cola** a **Interrumpido** y exige que vuelvas a elegir el original. Las completadas, fallidas y canceladas mantienen su estado final.

La recuperación depende de cómo se haya enviado el archivo. Los de más de **50 MiB** usan subida multiparte: dosya puede consultar al servidor qué partes de **10 MiB** han llegado y enviar solo las que faltan. Una subida menor, de una sola solicitud, vuelve a empezar desde el byte cero tras elegir de nuevo el original.

## Antes de empezar

- Conserva el archivo de origen en su ubicación actual, sin renombrarlo ni editarlo.
- Abre dosya con la misma cuenta y el mismo espacio de trabajo que iniciaron la subida.
- Comprueba si el archivo ya figura como **Hecho** en el panel de subidas o en **Cola de subida**. Revisa también su carpeta de destino en **Archivos**: durante la recuperación se puede detectar una sesión completada en el servidor aunque la fila restaurada no tenga un acceso directo al archivo.
- Si la carpeta de destino se ha eliminado, bloqueado o pasado a solo lectura, resuelve ese problema de acceso antes de reanudar.

## Pasos: reanudar la subida interrumpida

1. Vuelve a dosya cuando se recargue la página y despliega el panel de subidas de la esquina inferior derecha.
2. Busca la fila marcada como **Interrumpido**. Confirma su nombre de archivo, tamaño y destino antes de seleccionar nada.
3. Elige **Reanudar** en esa fila. dosya abre el selector de archivos del navegador, ya que la pestaña recargada no puede recuperar automáticamente un archivo local.
4. Elige el archivo original. Su nombre y tamaño en bytes deben coincidir con los de la fila interrumpida. Si alguno difiere, dosya rechaza la selección para que otro archivo no sustituya al original sin aviso.
5. Mantén la página abierta mientras la fila vuelve a **En cola** y después muestra el progreso en bytes. En una recuperación multiparte, el estado del servidor determina qué números de parte faltan; el porcentaje guardado no basta.
6. Espera a **Hecho**. Usa **Abrir en Archivos** si está disponible. Si no, ve a **Archivos** y abre el destino registrado. Confirma el nombre y el tamaño en bytes del elemento en la nube.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Panel de subidas de dosya con resume-example.txt interrumpido y un control para reanudarlo." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Tras recargar, despliega el panel de subidas y usa <strong>Reanudar</strong> en la fila interrumpida. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Página de subida de dosya con los dos archivos de muestra completados tras reanudar la subida interrumpida." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>La fila recuperada llega a <strong>Hecho</strong> y ofrece <strong>Ver archivo</strong> e <strong>Ir a la ubicación</strong>. <a href="/screenshots/upload-recovered-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La fila interrumpida se reanuda al volver a elegir el archivo de origen correspondiente y acaba pasando a **Hecho**. Aparece un único resultado previsto en la nube, en el destino original, y su tamaño mostrado coincide con el original local.

## Límites y detalles importantes

- Los navegadores no permiten que una web conserve acceso sin restricciones a un archivo local tras recargar. Debes volver a elegir el archivo de origen.
- dosya conserva solo las **50** filas de transferencia más recientes de ese perfil del navegador. Borrar los datos del sitio, usar una sesión privada, cambiar de navegador o iniciar sesión con otra cuenta puede eliminar u ocultar la fila de recuperación.
- **Reintentar** solo funciona en una fila fallida mientras la pestaña conserve el archivo de origen. Tras recargar, una fila con **Error** mantiene Reintentar desactivado. Abre **Subidas → Cola de subida**, elige **Reintentar los fallidos** para pasarla a **Interrumpido**, selecciona **Reanudar** y vuelve a elegir el original correspondiente. Si estaba En cola o Subiendo al recargar, ya está Interrumpido y puedes usar Reanudar directamente.
- Si no coincide, aparece **No se pudo reanudar** con `That file does not match (name or size differs).` dosya no calcula hashes de dos archivos con igual nombre y tamaño antes de reanudar: elige el original con cuidado.
- No arrastres el archivo a la zona principal en lugar de usar **Reanudar**. Eso inicia otra subida y puede crear un conflicto de nombres u otra versión.
- Las filas completadas se conservan al recargar. Comprueba **Hecho** antes de reiniciar una transferencia que quizá haya terminado.
- Reanudar no anula las políticas actuales. El almacenamiento, los permisos del rol, un destino eliminado, un desbloqueo de carpeta caducado o un tipo de archivo recién bloqueado pueden detener la transferencia restante o su finalización.

## Solución de problemas

**Reanudar dice que el archivo no coincide.** Selecciona el archivo original con el mismo nombre y tamaño exacto en bytes. Si lo has renombrado o editado, quita la fila interrumpida e inicia otra subida con el archivo modificado.

**La fila sigue en Interrumpido tras elegir el archivo.** Confirma que elegiste un archivo y no cerraste el selector. Abre de nuevo **Reanudar** y busca el mensaje **No se pudo reanudar**: indica que no coincide el nombre o el tamaño.

**La subida vuelve a Error.** Lee el error bajo el nombre del archivo. Comprueba el almacenamiento del espacio de trabajo, el permiso de subida, la carpeta de destino y la estabilidad de la red antes de reintentar.

**El archivo ya existe en la nube.** Abre el destino desde Archivos y compara el nombre, el tamaño y la versión actual. Quita la fila interrumpida si la subida prevista ya está completa. No la reanudes solo para borrar el aviso.

**Ya no tienes el archivo de origen.** El navegador no puede completar la subida sin esos bytes. Quita la fila interrumpida y recupera el original de su dispositivo de origen o de otra copia de confianza.

**Reanudar empieza en el cero por ciento.** Es normal si el archivo usó una sola solicitud o si su sesión multiparte ya no se puede recuperar. Conserva el original sin cambios y deja que termine la nueva transferencia.

**La fila no aparece tras iniciar sesión.** Los metadatos de subida están vinculados al perfil del navegador y a la cuenta que los guardó. Vuelve a ese navegador y esa cuenta. Si se borró la fila o dejó de estar entre las últimas 50, revisa Archivos antes de crear otro intento.

## Guías relacionadas

- [Comprende el progreso y los estados de las subidas](/uploading/progress-and-states)
- [Soluciona una subida con error](/troubleshooting/failed-upload)
- [Cancela una subida de forma segura](/uploading/cancel-upload)
