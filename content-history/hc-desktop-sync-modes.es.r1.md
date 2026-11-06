---
{
  "articleId": "hc-desktop-sync-modes",
  "locale": "es",
  "revision": 1,
  "title": "Elige un modo de sincronización de escritorio",
  "summary": "Compara los cinco modos de sincronización, consulta qué eliminaciones se propagan y elige una regla para conflictos antes de emparejar carpetas.",
  "category": "desktop",
  "articleSlug": "sync-modes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Definiciones de los cinco modos, dirección y eliminación cotejadas con el código de escritorio el 10/10/2026. Capturas reales del asistente local, incluidas las reglas de conflictos de Completa. Proteger y subir completó una transferencia de muestra con verificación de bytes en D1/R2 aislados. Los otros modos, conflictos y eliminaciones no se probaron manualmente de principio a fin ni en producción. Revisión visual y de texto repetido según instrucciones y capturas de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "sincronización Completa",
    "Subir a la nube",
    "Proteger y subir",
    "Descargar de la nube",
    "Guardar en el equipo",
    "modo de sincronización",
    "conflicto",
    "eliminación",
    "copia de seguridad"
  ],
  "sourceRevision": 3,
  "sourceHash": "d040b6fccf59a6f494651cc993c455630e3707e005a10db26c91fdf30957645a"
}
---
Elige el modo en **Sincronización → Añadir carpeta para sincronizar → Modo**. Usa **Completa** para cambios en ambos sentidos, **Proteger y subir** para subir y conservar la copia en la nube tras borrar la local, o **Guardar en el equipo** para descargar y conservar la copia local tras borrar la de la nube. Los otros dos modos unidireccionales también propagan las eliminaciones desde el origen.

## Antes de empezar

- Decide de dónde parten los cambios: este ordenador, la carpeta en la nube o ambos.
- Conserva una copia aparte de los archivos importantes al probar un emparejamiento nuevo. Usa una carpeta pequeña desechable para probar eliminaciones y conflictos.
- Comprueba el espacio de trabajo y la carpeta de destino en la nube. Un destino erróneo puede afectar a sus archivos actuales.
- Lee la columna de eliminaciones. Un modo que conserva archivos de destino tras una eliminación aún puede actualizarlos si cambia el origen.

## Compara los cinco modos

<div class="help-table" role="region" aria-label="Desktop sync mode comparison; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Modo en la aplicación</th><th scope="col">Dirección de cambios</th><th scope="col">Eliminaciones</th><th scope="col">Cuándo usarlo</th></tr></thead>
<tbody>
<tr><th scope="row">Completa</th><td>Local ↔ nube</td><td>Se aplican en ambos sentidos</td><td>Editas en ambos lados y quieres que reflejen los mismos cambios.</td></tr>
<tr><th scope="row">Subir a la nube</th><td>Local → nube</td><td>Borrar en local puede borrar la copia en la nube</td><td>Este ordenador es el origen y la nube debe seguirlo.</td></tr>
<tr><th scope="row">Proteger y subir</th><td>Local → nube</td><td>Borrar en local no borra la copia en la nube</td><td>Quieres subir cambios locales y conservar en la nube los archivos borrados en local.</td></tr>
<tr><th scope="row">Descargar de la nube</th><td>Nube → local</td><td>Borrar en la nube puede borrar la copia local</td><td>La nube es el origen y el ordenador debe seguirla.</td></tr>
<tr><th scope="row">Guardar en el equipo</th><td>Nube → local</td><td>Borrar en la nube no borra la copia local</td><td>Quieres descargar cambios en la nube y conservar copias locales de archivos borrados en la nube.</td></tr>
</tbody>
</table>
</div>

En los modos unidireccionales, los cambios hechos solo en el destino no vuelven al origen. Las actualizaciones posteriores del origen pueden afectarlos. Por ejemplo, editar un archivo descargado en Guardar en el equipo no sube ese cambio.

## Pasos: elige el modo

1. **Abre el asistente de emparejamiento.** Ve a **Sincronización → Añadir carpeta para sincronizar**, elige ambas carpetas en **Carpetas** y pulsa **Continuar**.
2. **Elige la dirección.** Selecciona el modo según el origen previsto. El asistente actual empieza en **Proteger y subir**, no en Completa.
3. **Comprueba las eliminaciones.** Lee la descripción. Si esperas conservar una copia en el destino al borrar el origen, usa el modo protector correspondiente y compruébalo con archivos desechables.
4. **Elige una regla de conflictos para Completa.** Este modo muestra **Resolución de conflictos**. Elige **Conservar ambas copias** para conservar las dos versiones si hay conflicto, o **Prevalece el último cambio** para que el cambio posterior sustituya la otra versión. El valor inicial es Conservar ambas copias.
5. **Revisa Avanzado.** Pulsa **Continuar**, comprueba las exclusiones y los avisos de tamaño de carpeta y pulsa **Sincronizar**.
6. **Verifica la dirección con una muestra.** Añade una muestra inocua en el origen y comprueba que llegue al destino. Para Completa, repite con otra muestra creada en el otro lado. Consulta Problemas y el estado de la fila.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Los cinco modos en el asistente de emparejamiento de escritorio, con Proteger y subir seleccionado y sus descripciones visibles." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Cada modo describe su <strong>dirección y eliminaciones</strong>. Elige el comportamiento antes de pulsar Continuar. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-conflicts-2026-10-10.webp" alt="Modo Completa seleccionado en el asistente, con Resolución de conflictos: Prevalece el último cambio y Conservar ambas copias." width="512" height="752" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elegir <strong>Completa</strong> muestra las opciones de conflictos bajo la lista. <strong>Conservar ambas copias</strong> es la opción inicial; Prevalece el último cambio puede sustituir una versión. <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La columna **Modo** del emparejamiento refleja tu elección. Las muestras creadas en el origen llegan al destino previsto. En un modo unidireccional, la muestra creada solo en el destino no se transfiere al origen.

Para comprobar una regla de eliminación, usa un archivo desechable ya presente en ambos lados. Bórralo del origen, deja que finalice la sincronización y revisa ambas carpetas. No pruebes una regla destructiva con un archivo que necesites conservar.

## Cambia el modo de un emparejamiento guardado

La aplicación muestra el modo guardado, pero Resumen no permite editarlo. Anota la ruta local y el destino en la nube, pausa el emparejamiento, pulsa **Quitar** en su menú de tres puntos y crea otro con el modo deseado. Quitar detiene la relación sin borrar archivos.

Revisa los archivos presentes antes de reiniciar. Recrear el emparejamiento inicia una comparación nueva; no deshace eliminaciones ni sustituciones anteriores. Usa [Archivos eliminados](/files/restore-deleted) o [Historial de versiones](/files/version-history) cuando sean opciones de recuperación aplicables.

## Limitaciones

Los modos protectores conservan las copias de destino cuando se borra el origen. Siguen transfiriendo cambios: no conservan indefinidamente todas las versiones históricas. La recuperación y las versiones retenidas dependen de los límites aplicables al archivo y la cuenta.

Las reglas de conflictos se aplican cuando Completa detecta cambios que compiten. Conservar ambas copias evita elegir automáticamente una ganadora y puede dejar copias extra que debas conciliar. Prevalece el último cambio no garantiza elegir la versión que querías. Revisa **Problemas** para ver conflictos pendientes y archivos omitidos.

## Solución de problemas

**Un cambio local no llega a la nube.** Comprueba si el modo es Descargar de la nube o Guardar en el equipo. Esos modos reciben cambios de la nube; no suben los cambios locales de ese emparejamiento.

**Un cambio de la nube no llega al ordenador.** Comprueba si el modo es Subir a la nube o Proteger y subir. Suben cambios locales y no descargan cambios de la nube.

**Una copia de destino desapareció al borrar el origen.** Comprueba si el modo es Completa, Subir a la nube o Descargar de la nube, que propagan las eliminaciones correspondientes. Pausa el emparejamiento antes de recuperar y revisa su modo para evitar que vuelva a borrar el archivo.

**Hay copias duplicadas por un conflicto.** Revisa Problemas y la regla elegida. Con Conservar ambas copias, compara tus copias, guarda la versión que quieras y resuelve el conflicto antes de seguir con tareas importantes.

**El modo parece correcto, pero falta una muestra.** Revisa pausas, espacio de trabajo, exclusiones, almacenamiento y errores por archivo. Sigue la solución de problemas de configuración de carpetas antes de recrear el emparejamiento.

## Preguntas frecuentes

### ¿Qué modo se elige inicialmente?

El asistente actual empieza con Proteger y subir.

### ¿La sincronización unidireccional impide editar el destino?

No. Define la dirección de transferencia, no los permisos. Los cambios del destino no vuelven al origen y pueden verse afectados por actualizaciones posteriores del origen.

### ¿Un modo protector crea una copia de seguridad inmune al borrado?

Evita propagar eliminaciones en la dirección indicada. Los cambios del origen sí se transfieren. Guarda una copia de seguridad independiente si necesitas recuperarla por separado.

## Guías relacionadas

- [Configura la sincronización de escritorio](/desktop/sync-folder)
- [Restaura una versión anterior](/files/version-history)
- [Restaura archivos eliminados](/files/restore-deleted)
