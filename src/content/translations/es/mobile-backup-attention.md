---
{
  "articleId": "hc-mobile-backup-attention",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los elementos de la copia de seguridad móvil que requieren atención",
  "summary": "Interpreta los avisos de la copia de seguridad móvil, abre el control adecuado y restablece los errores con intentos agotados. Revisa también las omisiones por tamaño y las esperas.",
  "category": "files",
  "articleSlug": "mobile-backup-attention",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/backup/ui/attention.ts, coverageScope.ts, ledger.ts, orchestrator.ts y apps/mobile/app/(tabs)/backup.tsx, backup-failed.tsx, incluidas pruebas específicas. Esta revisión aún no está publicada en producción.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "copia de seguridad móvil requiere atención",
    "elementos con errores en la copia de seguridad",
    "aviso de copia de seguridad de fotos",
    "almacenamiento en la nube",
    "copia de seguridad de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "b1817d83e6a5159da77d148ae5fab10930651a7fc5fe90710097c0aca1e90ac2"
}
---
La pestaña de copia de seguridad separa los avisos de configuración y reglas de los errores de cada transferencia. Elige la vía de recuperación según el texto de la fila. No todas indican errores ni se pueden tocar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" alt="Recuperación de la copia de seguridad móvil según configuración, acceso a fotos, carpetas, red, pausas, errores y límites de tamaño." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Asocia el aviso con la acción de recuperación correspondiente: ajustes, permisos, red o elementos con errores. <a class="workflow-map-full" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Copia de seguridad** y confirma el espacio de trabajo de la cabecera. Con al menos dos filas, el encabezado muestra **N elementos antes de la primera copia de seguridad** durante la configuración inicial o **N elementos requieren atención** después.
2. Resuelve primero las filas de **configuración y acceso**:
   - **Terminar de configurar la copia de seguridad** vuelve a la configuración inicial.
   - **Permitir acceso a las fotos** solicita permiso para acceder a la fototeca.
   - **Acceso limitado a las fotos** abre los ajustes del dispositivo para ampliar la selección del sistema operativo.
   - **Ninguna carpeta seleccionada** abre **Carpetas del dispositivo**. Activa al menos un origen.
   - **Qué incluir en la copia de seguridad** pide revisar la inclusión de todas las carpetas.
3. El aviso de exclusión abre **Carpetas del dispositivo** o **Ajustes de copia de seguridad** según si la causa es un álbum, el tipo de contenido, la fecha inicial o el tamaño máximo.
4. Las filas de conexión indican estados, no archivos con errores. **Sin conexión** indica **La copia de seguridad se reanudará cuando vuelva la conexión.** **Esperando a que haya Wi-Fi** lleva a los ajustes porque la copia automática se pausa con datos móviles. **Wi-Fi desactivado** avisa de que hacer una copia manual ahora usará datos móviles.
5. Si aparece **Copia automática en pausa**, corrige la causa indicada de almacenamiento, pertenencia o permisos. Espera a que acabe la ejecución activa y toca la fila para reintentar. No admite acciones mientras el botón principal siga sirviendo para detener la copia.
6. Toca la cifra **Error** para abrir **Elementos con errores**. Los elementos aparecen tras su primer error registrado. Con menos de 5 intentos pueden volver a intentarse en un análisis automático posterior. El quinto error los retira hasta que **Reintentar los N errores** pone los intentos a cero.
7. Lee cada nombre, tamaño en bytes y último error. Se cargan como máximo las 200 filas más recientes, pero se conserva el total real. Si hay más, se indica **Se muestran los 200 elementos más recientes de un total de N.**
8. Elige **Reintentar 1 elemento** o **Reintentar los N errores**. Se ponen a cero los intentos de todas las filas con errores de ese espacio de trabajo y se inicia una ejecución. **Reintentando N elementos** confirma la acción. **No se pudo reintentar: <message>.** indica que el propio reinicio ha fallado.
9. Trata **Omitidos por tu límite de tamaño** por separado. Pulsa **Cambiar el límite de tamaño** para cambiar las futuras decisiones por tamaño. Reintentar no restablece las filas omitidas por tamaño.

Los originales ilegibles también pueden aparecer en el panel de copia de seguridad. En iPhone, el texto señala problemas de descarga de iCloud o de acceso. En Android, de acceso al archivo. Se reintentan en otra ejecución. Si Android sigue indicando cero bytes tras volver a consultar el tamaño a los 1,5 segundos, se consume un intento y el elemento pasa a Error, sin subir una copia vacía.

Detener cancela el trabajo en cola y vacía la lista de originales pendientes de eliminar tras la copia de seguridad. Una subida nativa ya en curso puede completarse en el servidor. La siguiente ejecución comprueba las huellas del servidor antes de decidir si necesita volver a enviar los bytes.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Aplicaciones de dosya para iPhone y Android para abrir el panel de copia de seguridad móvil y su lista de elementos con errores." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Abre los controles de recuperación en la aplicación nativa que gestiona los permisos afectados de la fototeca y del segundo plano. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Una fila de reglas o permisos corregida desaparece al volver a evaluar su condición. Una transferencia restablecida sale de **Elementos con errores** tras subirse correctamente. Si vuelve, el error más reciente queda visible para diagnosticarlo o usar **Informar de estos errores**.

Sin elementos con errores se muestra **No ha fallado nada. Todos los elementos de este espacio de trabajo han terminado o siguen en la cola.** No cuenta los archivos excluidos deliberadamente por los filtros actuales. Los omitidos por tamaño se registran aparte.

En la implementación local actual, subir el límite no vuelve a poner en cola las filas `skipped_large`. Siguen visibles como historial. Para copiar ya uno de esos originales, súbelo desde Archivos tras confirmar el límite de subida del espacio de trabajo y el permiso de tu rol.

## Guías relacionadas

- [Protege las fotos por primera vez](/files/mobile-photo-backup)
- [Ajusta la copia de seguridad](/files/mobile-backup-settings)
