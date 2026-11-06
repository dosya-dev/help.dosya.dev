---
{
  "articleId": "hc-mobile-backup-progress",
  "locale": "es",
  "revision": 1,
  "title": "Supervisa el progreso de la copia de seguridad móvil en la nube",
  "summary": "Lee los estados de protección, pendientes, fallos, cola, análisis, subida y pausa de dosya y verifica una copia reciente en la nube antes de eliminar el original del móvil.",
  "category": "files",
  "articleSlug": "mobile-backup-progress",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado el 14/10/2026 con el código local actual de recuentos incluidos, círculo de progreso, estados del motor, filas en vivo de Actividad, tareas en segundo plano, fallos, historial y verificación del espacio de trabajo. Se revisaron la imagen y el texto repetido con las instrucciones existentes de la guía y el tema de la captura; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-background"
  ],
  "keywords": [
    "progreso de copia de seguridad móvil",
    "estado de copia de seguridad de fotos en la nube",
    "progreso de subida de fotos",
    "copia de seguridad pendiente",
    "copia de seguridad en pausa",
    "copia de seguridad de dosya móvil"
  ],
  "sourceRevision": 3,
  "sourceHash": "f24fdbe054b225ec83c52670ada8918b23ecaad407e7aa4f0c65f4960d64b6a6"
}
---
Una foto solo está protegida si acabó la subida y se puede abrir su copia en la nube. **Copia de seguridad** separa lo incluido de la transferencia actual: el círculo indica cuánto de lo seleccionado está protegido, el desglose los recuentos sin resolver y **Actividad** lo que hizo la ejecución actual o anterior.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-progress-map-2026-10-14.webp" alt="Flujo «Supervisa el progreso de la copia de seguridad móvil en la nube»: lee Protegidos X de Y. El total es la fototeca accesible tras aplicar filtros de dosya, no todas las fotos del móvil necesariamente. Cuando quede inactivo, abre Archivos en el mismo espacio de trabajo y la foto de prueba reciente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mapa de la interfaz: lee el círculo, revisa el desglose y Actividad y abre una copia reciente en la nube. <a href="/screenshots/mobile-backup-progress-map-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma el espacio de trabajo arriba en Copia de seguridad.
- Revisa **Qué se incluye en la copia de seguridad** para saber qué carpetas, tipos, fechas y tamaños entran en el total.
- Conserva una foto reciente sin datos confidenciales para verificar.
- Usa una red y alimentación permitidas por **Ajustes de copia de seguridad**.

## Pasos: lee el progreso de la copia de seguridad

1. Abre **Copia de seguridad**.
2. Lee el centro del círculo:
   - **Analizando…** indica que descubre archivos aptos de la fototeca.
   - **Creando copia de seguridad** indica una o más subidas activas.
   - **En pausa · esperando a que haya Wi-Fi**, **En pausa · esperando a que se conecte el cargador** o **En pausa · sin conexión** indican espera temporal.
   - **Dejando que se enfríe…** se reanuda solo al enfriarse el dispositivo.
   - **En pausa** sin espera temporal indica un fallo guardado que exige atención y reintento.
   - **Protegido** indica copia de seguridad automática activada y motor inactivo.
3. Lee **Protegidos X de Y**. El total es la fototeca accesible tras aplicar filtros de dosya, no necesariamente todas las fotos del móvil.
4. Compara **Con copia de seguridad**, **Pendiente** y **Error**. Toca Error si hay fallos u omisiones por tamaño.
5. Baja a **Actividad**. Durante una ejecución muestra el análisis, el recuento en cola, los porcentajes por archivo y hasta cinco errores actuales.
6. Revisa el historial: hora, espacio de trabajo, número de subidos, ya incluidos y fallos de ejecuciones anteriores.
7. Cuando quede inactivo, abre **Archivos** en el mismo espacio de trabajo y luego la foto de prueba reciente.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Página de dosya móvil sobre copia de seguridad automática de fotos a resolución completa y progreso." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa Copia de seguridad para el estado en vivo y Archivos para verificar la copia final en la nube. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Al completarse las subidas, aumenta el recuento protegido y baja el pendiente; Actividad registra la ejecución completada en el espacio de trabajo deseado. La foto de prueba se abre en dosya tras actualizar.

## Límites y detalles importantes

- Los elementos excluidos por fecha, carpeta, tipo o tamaño quedan fuera del total protegido.
- Los fallos y omisiones por tamaño se contabilizan aparte: **Pendiente** puede llegar a cero mientras **Error** o **demasiado grandes** aún requieren revisión.
- Una tarea en segundo plano de iPhone puede continuar con la lista JavaScript vacía; se muestra **Subiendo en segundo plano**.
- No elimines el original del móvil solo porque acabó un análisis. Abre antes la copia en la nube.

## Solución de problemas

**El total es menor que la fototeca.** Revisa el acceso limitado y todos los filtros de copia de seguridad. El círculo describe lo seleccionado.

**El progreso está en pausa.** Lee la espera o aviso exacto. Recupera Wi-Fi o alimentación para una espera temporal; corrige almacenamiento, pertenencia o permiso de subida para una pausa por error que impide continuar y toca una vez para reintentar.

**Un archivo sigue fallido.** Abre la vista de fallos, lee su error y reintenta tras corregir la causa. Al alcanzar el límite de intentos, deja de reintentarse automáticamente.

**El recuento cambió tras borrar archivos del móvil.** Se recalcula lo incluido desde la fototeca accesible actual, pero el historial de subidas puede conservar registros ya eliminados del dispositivo.

## Guías relacionadas

- [Configura la copia de seguridad móvil](/files/mobile-photo-backup)
- [Corrige la copia en segundo plano](/troubleshooting/mobile-background-backup)
