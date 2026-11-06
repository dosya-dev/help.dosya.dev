---
{
  "articleId": "hc-desktop-sync-issues",
  "locale": "es",
  "revision": 1,
  "title": "Diagnostica la sincronización con Problemas y Actividad",
  "summary": "Localiza errores de carpeta, avisos y archivos fallidos. Sigue el progreso en Actividad, corrige la causa, reintenta y verifica el destino.",
  "category": "desktop",
  "articleSlug": "sync-issues",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "El 11/10/2026 se revisaron la interfaz actual de sincronización, IPC, registro de errores, Reintentar del sondeo real y reconciliación en cola. Capturas nativas de macOS con API/D1/R2 aislados muestran Problemas, Actividad y los controles de archivos fallidos de Resumen. Un EACCES real en una muestra ilegible de 41 bytes creó su entrada de error; al restaurar el permiso y pulsar Reintentar, se subió, se borró el error y coincidieron los bytes descargados del destino. Conservar ambas, manual y automático, se completó bien. Reintentar durante una transferencia tiene cobertura automatizada SQLite/sondeo. Recuperación de red, Reintentar de carpeta, Borrar, Windows/Linux, recuperación de permisos de Mac App Store aislada y producción solo tienen revisión de código o siguen sin verificar. Deben publicarse las correcciones de escritorio correspondientes antes de desplegar estas instrucciones. Diseño y texto repetido revisados con las instrucciones y la captura de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. No se cambiaron el comportamiento ni las imágenes.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "sincronización de escritorio",
    "problemas de sincronización",
    "actividad",
    "archivos sin sincronizar",
    "reintentar",
    "sin conexión",
    "permiso de carpeta"
  ],
  "sourceRevision": 2,
  "sourceHash": "146c1b5026280002ed7f222bf10a214d7fa82d5e0a2b1a5decbb85ccd172da00"
}
---
Abre **Sincronización**, revisa la carpeta afectada en **Resumen**, usa **Problemas** para errores y avisos de carpeta y **Actividad** para operaciones recientes. Para archivos fallidos, pulsa **N archivos sin sincronizar** en Resumen. Corrige la causa antes de **Reintentar** y confirma después que llegaron al destino.

## Antes de empezar

- Elige el espacio de trabajo del emparejamiento afectado. Anota carpeta en la nube, ruta local y **Modo** en Resumen.
- Mantén la aplicación abierta y el ordenador activo al comprobar una transferencia. Reconecta los discos externos del emparejamiento.
- Guarda aparte una copia del trabajo importante antes de tomar una decisión que pueda sustituir o borrar archivos.
- Comprueba la [dirección del modo de sincronización](/desktop/sync-modes). Un cambio local no se sube con Descargar de la nube ni Guardar en el equipo; uno en la nube no se descarga con Subir a la nube ni Proteger y subir.
- Anota el error antes de vaciar listas o reiniciar. Nombres y rutas pueden ser personales: omite credenciales y contenido privado al informar.

## Pasos: identifica qué requiere atención

1. **Busca el emparejamiento en Resumen.** Elige **Sincronización** en la barra lateral. Identifica la carpeta en la nube y la ruta local; revisa **Modo** y **Estado**. **En pausa** requiere reanudar; **Desconectado** indica falta de conexión y **En espera** puede indicar un límite temporal de solicitudes. **Sincronizado** describe el ciclo actual de la carpeta; busca también el aviso de archivos fallidos.
2. **Abre Problemas.** Elige la pestaña **Problemas**. Un error de carpeta muestra mensaje, ruta, **Reintentar** e **Informar**. Un aviso de permiso de macOS ofrece **Elegir otra carpeta**: vuelve a elegir la carpeta local prevista en el selector del sistema. Los avisos explican observación aplazada, archivos omitidos o copias en conflicto. Léelos antes de decidir; no implican necesariamente que se haya detenido toda la carpeta.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Pestaña Problemas de sincronización con un aviso informativo de copia en conflicto y la acción Mostrar ambas versiones." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Problemas</strong> también muestra avisos informativos. Esta muestra indica que se conservó una copia en conflicto; los controles de archivos fallidos están en Resumen. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

3. **Revisa los archivos fallidos en Resumen.** Vuelve a **Resumen** y pulsa **N archivos sin sincronizar** bajo el estado de carpeta, si aparece. La lista muestra cada ruta, motivo y **Se reintentará** o **Sin reintento**. **Sin reintento** indica que cesaron los intentos automáticos; permite reintentar a mano tras corregir la causa.
<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp" alt="Resumen con archivos fallidos desplegados, error de acceso de retry-notes.txt y botones Reintentar y Borrar." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>El aviso <strong>1 archivo sin sincronizar</strong> despliega los archivos fallidos. Esta muestra necesita corregir su permiso local antes de <strong>Reintentar</strong>; <strong>Borrar</strong> solo descarta el error registrado. <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

4. **Revisa el progreso y contexto en Actividad.** Elige **Actividad**. Lee las operaciones de la carpeta afectada. Durante un ciclo, una cabecera en directo muestra fase actual y tiempo transcurrido. La preparación puede tardar antes de mostrar un porcentaje. Actividad puede incluir emparejamientos de otros espacios de trabajo: identifica las entradas por nombre de carpeta.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Pestaña Actividad de sincronización con operaciones recientes, horas y nombres de carpeta." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Actividad</strong> ayuda a explicar qué ocurrió y qué ocurre ahora. Identifica la carpeta de cada mensaje; las entradas recientes pueden abarcar varios espacios de trabajo. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: corrige la causa y reintenta

1. **Corrige el motivo indicado.** Recupera la conexión o el disco, cierra la aplicación que mantiene ocupado un archivo o corrige permisos locales. Ante errores de almacenamiento en la nube o permisos del espacio de trabajo, resuelve el límite o pide acceso al administrador. Para descargar, revisa también el espacio libre del ordenador.
2. **Reanuda un emparejamiento pausado a propósito.** Usa **Reanudar** de la fila en Resumen. **Reanudar todo** reanuda los emparejamientos pausados del espacio de trabajo. Si el aviso indica **Sincronización pausada: todas las carpetas.**, **Reanudar todo** libera la pausa global. Una carpeta pendiente de permiso de macOS sigue necesitando **Elegir otra carpeta**.
3. **Usa el Reintentar adecuado.** Para errores de carpeta, pulsa **Reintentar** en su tarjeta de Problemas. Para archivos fallidos, despliega **N archivos sin sincronizar** en Resumen y pulsa **Reintentar** de esa lista. Reintenta todos los archivos fallidos del emparejamiento, incluidos los de **Sin reintento**. Siguen listados hasta que las transferencias correctas borran sus errores.
4. **Deja que se complete el ciclo.** Usa **Sincronizar** de la fila si hace falta otro ciclo tras corregir la causa. Solicita trabajo; no concede permisos ni resuelve conflictos. No lo pulses repetidamente durante un ciclo activo. Revisa el resultado en Actividad.
5. **Verifica el destino.** Sigue la dirección del emparejamiento hasta la carpeta correcta, local o en la nube. Confirma los nombres previstos y abre tus copias de destino para comprobar que son las versiones esperadas. Compara los archivos importantes con las copias guardadas aparte.

## Resultado esperado

Los archivos afectados llegan al destino previsto y desaparecen sus entradas de error. La carpeta vuelve a su estado normal tras el ciclo, sin errores ni conflictos relevantes pendientes. Puede quedar un aviso informativo que explique una limitación del emparejamiento.

Revisa el destino además de la interfaz. **Sync complete**, **Sincronizado**, una **Última sincronización** reciente o un aviso de éxito no prueban por sí solos que todo se transfirió. Los archivos excluidos quedan fuera de las transferencias del emparejamiento.

## Acciones que requieren cuidado

**Borrar** en la lista descarta los errores registrados. No corrige la causa ni prueba que se transfiriera bien. Pueden reintentarse los archivos en otro ciclo. Para confirmar la recuperación, usa Reintentar tras corregir la causa.

El menú de tres puntos ofrece **Abrir carpeta** y **Quitar**. Quitar detiene el emparejamiento y borra su relación guardada y estado de sincronización; conserva los archivos locales y los existentes en la nube. Quitar y añadir de nuevo inicia otra comparación. Hazlo solo si necesitas reconstruir la relación, tras anotar destino, modo y exclusiones y guardar copias importantes.

Si Resumen pregunta por archivos desaparecidos localmente, primero reconecta o localiza el disco o la carpeta previstos. **Conservar las copias en la nube** rechaza la eliminación pendiente en la nube. **Eliminar también de la nube** la autoriza y mueve los archivos afectados a la papelera en la nube. No uses eliminar para cerrar un aviso que no entiendas.

## Limitaciones

Problemas no lista todos los archivos fallidos. Su aviso tampoco cuenta todos los avisos informativos ni peticiones de permiso. Revisa los archivos fallidos de Resumen aunque Problemas diga **Sin problemas**.

Actividad muestra mensajes recientes de sincronización, no un historial permanente completo. El estado actual incluye las últimas 50 entradas entre todos los emparejamientos. La lista muestra hasta 200 errores recientes de un emparejamiento; el total puede ser mayor. Reintentar abarca sus archivos fallidos, incluso los que no se muestran.

Modo, exclusiones y permisos siguen rigiendo las transferencias tras reintentar. Esta guía trata la sincronización habitual de carpetas; Vault usa otro flujo. El aviso de acceso a carpetas de Mac App Store es propio de la edición aislada de macOS.

## Resolución de problemas

**La carpeta está Desconectado.** Recupera la conexión y deja abierta la aplicación. La sincronización comprueba si vuelve y se reanuda al recuperarla. Si Actividad indica mantenimiento, espera a que el servicio esté disponible. Recrear el emparejamiento no restablece la conexión.

**La fila indica En espera.** Un límite de solicitudes puede pausarlas temporalmente. Deja que pase el plazo: el motor programa su reanudación. Reintentar varias veces no elimina el límite.

**Problemas dice Sin problemas, pero falta un archivo.** Revisa archivos fallidos en Resumen, espacio de trabajo activo, modo y ruta local. Comprueba las exclusiones y revisa el destino previsto.

**Reintentar se ejecuta, pero vuelve el error.** Relee el motivo: la causa puede persistir. El reintento manual permite nuevos intentos automáticos; no cambia los límites de almacenamiento ni los permisos.

**Actividad trabaja en otra carpeta.** Puede mostrar varios espacios de trabajo. Identifica el emparejamiento por nombre de carpeta y confirma el espacio de trabajo elegido en Resumen.

**No se muestra el estado de sincronización.** Resumen ofrece **Reintentar** si no alcanza el motor. Úsalo y reinicia la aplicación si el estado sigue sin estar disponible. Anota antes los errores visibles.

**Sigo sin identificar la causa.** Pulsa **Informar** en el error de carpeta o abre **Ayuda → Informar de un problema…**. Describe dirección prevista, carpeta afectada, error y qué probaste. Revisa las opciones de captura y diagnóstico antes de **Enviar informe**. El registro reciente opcional incluye nombres de archivos; está desactivado por defecto. La captura se toma al enviar: muestra solo lo que quieras compartir.

## Preguntas frecuentes

### ¿Por qué una carpeta Sincronizado indica archivos sin sincronizar?

El estado de fila y los errores por archivo describen cosas distintas. Un ciclo puede completarse con archivos aún fallidos. Despliega el aviso y verifica cada archivo.

### ¿Reintentar incluye los archivos Sin reintento?

Sí. Reintentar en la lista permite otro intento de todos los archivos fallidos del emparejamiento, incluidos los Sin reintento. Corrige antes la causa.

### ¿Borrar elimina los archivos fallidos?

No. Vacía la lista de errores. Los archivos siguen donde están y otro ciclo puede reintentarlos.

### ¿Debo cambiar el modo de sincronización para que aparezca un archivo?

Primero comprueba si el modo actual corresponde a la dirección prevista. Cambiar la relación puede alterar las actualizaciones y eliminaciones. Diagnostica errores y exclusiones antes de crear otro emparejamiento.

## Guías relacionadas

- [Configura la sincronización de escritorio](/desktop/sync-folder)
- [Elige un modo de sincronización](/desktop/sync-modes)
- [Resuelve conflictos y conserva ambas copias](/desktop/sync-conflicts)
