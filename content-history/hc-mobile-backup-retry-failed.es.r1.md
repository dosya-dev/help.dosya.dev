---
{
  "articleId": "hc-mobile-backup-retry-failed",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta los elementos con errores de la copia de seguridad móvil",
  "summary": "Restablece en lote todos los errores de la copia de seguridad móvil. Distingue cómo se aplica el límite de cinco intentos y gestiona omisiones por tamaño y pausas bloqueantes.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-failed",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/app/backup-failed.tsx, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/transport/backgroundTransport.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx y apps/mobile/src/backup/ui/CoverageRing.tsx. No se probó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "reintentar errores de copia de seguridad móvil",
    "Estado y widgets de la copia de seguridad móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "cdd73d03f230debc29185cca3a011fc70fc0e5c5d2040da2707571db274dd5f5"
}
---
**Elementos con errores** muestra todas las filas del registro con estado `error`, sin esperar a que alcancen cinco intentos. Los reintentos difieren entre el procesamiento en primer plano, la preparación en segundo plano y la transferencia nativa en segundo plano.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" alt="Recuperación de errores de la copia de seguridad móvil: abrir los elementos con errores, revisar todas las filas, corregir la causa común, reintentar en lote, resolver una pausa independiente y verificar el resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Errores de la copia de seguridad móvil: abre **Failed items**, revisa todas las filas con errores, corrige su causa común, usa la única acción en lote **Retry all**, resuelve por separado el estado **Paused** y verifica el resultado actual. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué contiene la pantalla**

Abre el recuento de errores de la copia de seguridad para ir a **Elementos con errores**. Carga las filas `error` del espacio de trabajo activo, con uno o con los cinco intentos agotados. Muestra como máximo las 200 más recientes. Si hay más, indica **Se muestran los 200 elementos más recientes de un total de _N_.** El botón y el restablecimiento usan el total real del registro.

## Pasos

1. Lee los nombres y errores exactos y corrige la causa común: restablece el acceso a fotos, haz accesible el original, desbloquea o autoriza el destino, reconecta o resuelve el almacenamiento y la pertenencia al espacio de trabajo.
2. Si no puedes explicar los errores, elige **Informar de estos errores**. El informe incluye el total de filas `error`, también las que exceden las 200 mostradas.
3. Elige **Reintentar 1 elemento** o **Reintentar los _N_ errores**. No hay detalles ni reintento por fila. La acción en lote cambia todas las filas `error` del espacio de trabajo activo a `pending`, pone los intentos a cero, borra el error guardado e inicia la copia de seguridad.
4. Busca **Reintentando 1 elemento** o **Reintentando _N_ elementos**. Si el restablecimiento o la llamada de ejecución lanza un error, dosya indica **No se pudo reintentar: _motivo_.**
5. Comprueba **Archivos** en la nube y vuelve a abrir **Elementos con errores**. Las filas subidas correctamente desaparecen. Un error actual puede volver con un mensaje y recuento de intentos nuevos.

### Cómo varía el límite de cinco intentos según el tipo de procesamiento

En primer plano, una fila `error` con menos de cinco intentos puede reintentarse en otra ejecución. Tras el quinto, el análisis la excluye. En las transferencias nativas en segundo plano, los errores vuelven a `pending` y suman un intento. El planificador puede reintentarlos mientras `attempts < 5`.

Si la preparación nativa en segundo plano no puede leer un elemento, este sigue `pending` y suma un intento. Al llegar a cinco, el planificador lo excluye, pero no pasa a `error`. Por eso no aparece en **Elementos con errores** ni se restablece con el reintento en lote. Si el original ya se puede leer pero sigue atascado así, informa del caso. No esperes que la pantalla de errores lo restablezca.

Un archivo vacío preparado en segundo plano o un rechazo al iniciar la subida directa pasa a `error` de inmediato. Aparece en **Elementos con errores** y espera al reintento en lote aunque lleve menos de cinco intentos. Detener la preparación al alcanzar el límite de preparación o por falta de espacio en el dispositivo no consume un intento del elemento.

### Archivos omitidos y pausas bloqueantes

Las filas de **Omitidos por tu límite de tamaño** no entran en el reintento. Usa **Cambiar el límite de tamaño**. Con los mismos ajustes volverían a omitirse. Esta lista también carga como máximo las 200 filas más recientes y conserva el total real.

Un error bloqueante del espacio de trabajo puede registrar el elemento y activar **En pausa** por separado antes de iniciar los siguientes. Resuelve la causa, vuelve a **Copia de seguridad** y toca el control de copia de seguridad **En pausa** que indica **Toca para reintentar**. El reintento en lote restablece las filas con errores, pero por sí solo no quita esa pausa.

Si no quedan errores ni omisiones por tamaño, aparece **No ha fallado nada. Todos los elementos de este espacio de trabajo han terminado o siguen en la cola.** Esto puede incluir una fila pendiente de preparación en segundo plano con los intentos agotados: la pantalla solo comprueba las filas `error` y `skipped_large`.

## Resultado esperado

El botón restablece todas las filas `error` del espacio de trabajo activo, visibles o no, e inicia una ejecución tras corregir la causa. Las omisiones por tamaño, la pausa independiente del espacio de trabajo y las filas en segundo plano aún `pending` con intentos agotados requieren otras vías de recuperación.

## Guías relacionadas

- [Supervisa la copia de seguridad](/files/mobile-backup-progress)
- [Resuelve pausas en segundo plano](/troubleshooting/mobile-background-backup)
