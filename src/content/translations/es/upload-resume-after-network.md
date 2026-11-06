---
{
  "articleId": "hc-upload-resume-after-network",
  "locale": "es",
  "revision": 1,
  "title": "Reanuda una subida tras un corte de red",
  "summary": "Recupera una subida a la nube interrumpida por la red: reinténtala en la misma pestaña o vuelve a elegir el original tras recargar el navegador.",
  "category": "uploading",
  "articleSlug": "upload-resume-after-network",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.test.ts, apps/web/src/lib/upload-persistence.test.ts, apps/api/src/lib/upload/body-pipeline.ts y apps/api/src/pages/api/upload/[sessionId]/status.ts. Se verificaron el tratamiento de Error de red, la conservación del estado final Error tras recargar, la restauración de filas en cola o en curso como Interrumpido, el paso a ese estado mediante Reintentar los fallidos sin un objeto File, la validación exacta de nombre y tamaño al reanudar, el umbral multiparte de 50 MiB, la reutilización de partes de 10 MiB, el reinicio de solicitudes únicas, las filas de sesiones completadas sin accesos al archivo y el tratamiento de elementos cancelados. Se inspeccionó la captura de la fila con error; no se cambió ningún recurso visual.",
  "related": [
    "hc-failed-upload",
    "hc-upload-recover-after-refresh",
    "hc-cancel-upload"
  ],
  "keywords": [
    "reanudar subida tras corte de red",
    "reintentar subida a la nube con error",
    "subida de archivos interrumpida por la red",
    "cola de subida de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "84323685f19f91a038267a3cb695ce4c6f14f4d94767fda2ff61de9da68c803c"
}
---
Una transferencia fallida puede mostrar **Error de red** bajo una fila con **Error**. Si la misma pestaña conserva el original, **Reintentar** devuelve esa fila a la cola. Recargar conserva la fila con **Error**, pero elimina los bytes del archivo. Elige **Reintentar los fallidos** para pasarla a **Interrumpido** y después usa **Reanudar** para elegir el original otra vez. Una fila que seguía **En cola** o **Subiendo** al recargar pasa de inmediato a **Interrumpido**.

## Antes de empezar

- Conserva el archivo original con el mismo nombre y tamaño. Reanudar rechaza otra selección con **Ese archivo no coincide: el nombre o el tamaño son distintos.**
- Confirma el espacio de trabajo y el destino de la fila antes de continuar. Reintentar no mueve la subida a la carpeta que tengas abierta.
- Recupera una conexión estable antes de elegir una acción. Reintentar repetidamente no repara una red que no está disponible.

## Pasos: reanudar una subida tras un corte de red

1. Abre **Subidas** o despliega la lista de subidas de la esquina inferior derecha.
2. Identifica la fila con error por su nombre, tamaño, espacio de trabajo y destino. Anota el error antes de cambiar nada.
3. Recupera la conexión y comprueba, cargando una página normalmente, que ya no se produce **Error de red**.
4. Si la pestaña siguió abierta y **Reintentar** está activado en la fila con **Error**, selecciónalo. dosya borra el error anterior y devuelve el mismo elemento a **En cola**.
5. Tras recargar, una fila fallida seguirá en **Error** con Reintentar desactivado. Revisa todas las filas fallidas y elige **Reintentar los fallidos**. Las filas que no conservan el original pasan a **Interrumpido** y guardan el error anterior como referencia.
6. Elige **Reanudar** en la fila **Interrumpido** afectada, selecciona el archivo original sin cambios y confirma. Si la fila estaba En cola o Subiendo al recargar, empieza aquí, pues al restaurarla ya se marcó como Interrumpido.
7. Comprueba que vuelve a **En cola** o **Subiendo**. Espera a **Hecho** y usa **Ver archivo** o **Ir a la ubicación** para revisar el resultado guardado.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Página de subida de dosya con recovery-example.txt en estado de error tras un error de red y una acción para reintentar la fila." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption><strong>Error de red</strong> aparece bajo el archivo afectado. Recupera la conexión y elige <strong>Reintentar</strong> en esa fila. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Reintenta primero un elemento afectado. **Reintentar los fallidos** devuelve a la cola solo las filas cuyo original sigue en la pestaña. Las restauradas quedan en **Interrumpido** para que elijas el original.

## Resultado esperado

La fila original llega a **Hecho** y aparece un archivo en su destino original. Los archivos de más de 50 MiB usan transferencias multiparte con partes de 10 MiB y pueden reutilizar las que el servidor siga registrando como subidas. Los de 50 MiB o menos reinician su única solicitud desde cero tras volver a seleccionarlos.

Si el servidor indica que la sesión reanudada ya está completa, la fila pasa a **Hecho** sin volver a subir nada. La fila recuperada puede carecer de los accesos **Ver archivo** o **Ir a la ubicación**. Abre **Archivos** y comprueba manualmente el destino registrado.

## Límites y detalles importantes

- Reintentar continúa con el mismo elemento de la cola. Soltar el archivo en la zona principal crea otro elemento y puede provocar un duplicado o un conflicto de nombres.
- Los archivos de más de 50 MiB usan partes de 10 MiB y pueden reanudarse a partir de las que el servidor siga registrando. Reanudar consulta el estado del servidor y no se fía del porcentaje guardado en el navegador.
- Los archivos de 50 MiB o menos usan una sola solicitud. No tienen partes reutilizables, así que reanudar vuelve a iniciar la solicitud desde cero.
- Al elegir el archivo, Reanudar solo valida el nombre y el tamaño. Conserva el original sin cambios: otro archivo puede tener ambos valores iguales.
- Recargar conserva como máximo los 50 registros más recientes de la cola de ese navegador. Guarda metadatos, no el contenido de los archivos locales.
- dosya avisa antes de cerrar o recargar mientras haya filas **En cola** o **Subiendo**. Cerrar el navegador o apagar el dispositivo puede interrumpirlas de todos modos.
- Una fila marcada deliberadamente como **Cancelado** no puede reanudarse. Revisa Archivos y empieza otra subida si no hay una copia completada.

## Solución de problemas

**Reintentar está desactivado tras recargar.** La fila fallida sigue correctamente en **Error**, pero el navegador ya no tiene los bytes del archivo original. Elige **Reintentar los fallidos** para pasarla a **Interrumpido**. Después, selecciona **Reanudar** y vuelve a elegir el original con el mismo nombre y tamaño.

**La fila ya está en Interrumpido tras recargar.** Estaba En cola o Subiendo cuando se recargó la página. Elige **Reanudar** directamente. Solo necesitas **Reintentar los fallidos** para pasar a ese estado las filas con Error conservadas.

**Reanudar dice que el archivo no coincide.** Selecciona el original con su nombre y tamaño en bytes originales. Si se ha editado o sustituido, conserva la fila interrumpida como referencia e inicia una subida nueva de forma deliberada.

**La fila vuelve a fallar de inmediato.** Copia el nuevo mensaje. Corrige la causa indicada de almacenamiento, extensión, permisos, bloqueo del destino o límites del espacio de trabajo antes de reintentar por un problema de red.

**Hay dos filas para el mismo archivo.** No sigas reintentando ambas. Comprueba si alguna copia ha llegado a Archivos, cancela el intento activo innecesario y conserva la fila con el destino correcto.

## Guías relacionadas

- [Soluciona una subida con error](/troubleshooting/failed-upload)
- [Recupera una subida tras recargar el navegador](/uploading/upload-recover-after-refresh)
- [Cancela una subida](/uploading/cancel-upload)
