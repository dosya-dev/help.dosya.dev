---
{
  "articleId": "hc-mobile-backup-status-ring",
  "locale": "es",
  "revision": 1,
  "title": "Interpreta el círculo de estado de la copia de seguridad móvil",
  "summary": "Interpreta los estados de protección, pendientes, errores, omisiones, pausas y filtros de la copia de seguridad móvil, incluida la actualización del círculo cada tres segundos.",
  "category": "files",
  "articleSlug": "mobile-backup-status-ring",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/coverage.ts, apps/mobile/src/backup/ui/CoverageRing.tsx, apps/mobile/src/backup/ui/CoverageFigures.tsx, apps/mobile/src/backup/ui/coverageScope.ts, apps/mobile/src/backup/ui/engineStatus.ts. No se probó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "círculo de estado de la copia de seguridad móvil",
    "Estado y widgets de la copia de seguridad móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "e65e5cb86aca471fde934751d522110aed4e80959a465dcf1ef0eb64833686fd"
}
---
El círculo de la copia de seguridad mide las fotos y vídeos aptos según los filtros actuales. No mide el almacenamiento ni se calcula solo con las filas que ya se han incorporado al registro durante el análisis.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" alt="Flujo del estado de la copia de seguridad móvil: proporción protegida, recuentos de copias, pendientes, errores y elementos demasiado grandes, filtros y estados del círculo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Estado de la copia de seguridad móvil: consulta primero la proporción protegida y los filtros, compara las tres columnas, abre los elementos con errores o demasiado grandes e interpreta la acción y la pausa del círculo. <a class="workflow-map-full" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si el permiso de acceso a las fotos permite contarlas, se muestra **Protegidos _subidos_ de _total_**. El arco usa esa proporción. Durante una ejecución, los recuentos del registro se actualizan cada 3 segundos y el tiempo transcurrido, cada segundo.

## Pasos

1. Abre **Copia de seguridad** y lee la cifra del círculo antes de interpretar el arco.
2. Consulta los filtros, como **Solo fotos**, **3 carpetas** o **Desde 17 sept 2025**. Toca la línea para cambiar la restricción.
3. Compara **Con copia de seguridad**, **Pendiente** y **Error**. Bajo Error puede aparecer **_N_ demasiado grandes**.
4. Toca la columna Error si hay errores u omisiones por tamaño. **Elementos con errores** muestra nombres y mensajes.
5. Lee el centro y el texto del círculo: **Iniciar copia de seguridad**, **Continuar con la copia de seguridad**, **Toca para detener**, **Toca para reintentar** o **Selecciona un espacio de trabajo para la copia de seguridad**.
6. Cuando indique **Protegido**, verifica la copia en **Archivos** en la nube. El círculo mide la cobertura de la fototeca, no si un archivo concreto en la nube se puede abrir.

### Cómo se calculan los recuentos

**Con copia de seguridad** cuenta las subidas del registro, sin superar el tamaño actual de la fototeca apta. **Pendiente** resta del total apto las filas subidas, omitidas por tamaño y con errores. Las transferencias en cola siguen pendientes. Así, una fototeca grande no parece casi completa solo por haber incorporado una pequeña tanda del análisis.

Sin un total accesible de la fototeca, dosya usa el registro: las subidas son las copias completadas y tanto `pending` como `queued` cuentan como pendientes. Por ello, un permiso limitado de acceso a las fotos puede dejar el denominador sin datos o reducirlo respecto a toda la fototeca del móvil.

### Estados del círculo

- **Analizando…**: dosya está detectando fotos y vídeos aptos.
- **Creando copia de seguridad**: el núcleo activo es verde. El texto puede añadir velocidad, tiempo restante estimado y tiempo transcurrido.
- **En pausa · esperando a que haya Wi-Fi**, **En pausa · esperando a que se conecte el cargador** o **En pausa · sin conexión**: se reanuda sola al desaparecer la causa.
- **Dejando que se enfríe…**: la temperatura está regulando el ritmo. También se reanuda automáticamente.
- **En pausa** con el color reservado para las acciones destructivas y **Toca para reintentar** indica un error bloqueante, no una espera por las reglas configuradas.
- **Protegido** si la copia de seguridad automática está activada y no hay trabajo bloqueante activo. **Listo** si está desactivada.

## Resultado esperado

La proporción protegida refleja los tipos de contenido, carpetas y fecha inicial elegidos. Los pendientes bajan al resolverse los elementos aptos. Los errores y los tamaños excesivos se pueden gestionar por separado. El texto indica si tocar inicia, detiene, continúa o reintenta la copia.

## Guías relacionadas

- [Supervisa la copia de seguridad](/files/mobile-backup-progress)
- [Resuelve pausas en segundo plano](/troubleshooting/mobile-background-backup)
