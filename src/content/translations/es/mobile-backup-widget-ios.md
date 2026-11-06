---
{
  "articleId": "hc-mobile-backup-widget-ios",
  "locale": "es",
  "revision": 1,
  "title": "Añade el widget de copia de seguridad de dosya en iPhone",
  "summary": "Añade el widget de copia de seguridad en iPhone, elige un tamaño compatible e interpreta sus datos, la última ejecución, las actualizaciones, el tema y la actividad en directo.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-ios",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/targets/backup-widget/index.swift, apps/mobile/modules/dosya-backup-status/ios/DosyaBackupStatusModule.swift, apps/mobile/src/backup/statusBridge.ts, apps/mobile/app.config.ts. No se probó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget de copia de seguridad móvil iOS",
    "Estado y widgets de la copia de seguridad móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3fd9b4919f8994bf21ff14d6f7b583e1e2fe252950340727cfc2ae0ff9b6f8"
}
---
La extensión de iOS ofrece **Backup status** en los tamaños pequeño y mediano del sistema. El mismo destino de compilación ofrece una actividad en directo para la copia de seguridad activa en versiones de iOS compatibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" alt="Widget de iPhone: añade el estado de copia de seguridad, ejecuta una copia para fijar el nombre del espacio de trabajo y verifica en la aplicación si el nombre retenido y el almacenamiento activo son de espacios distintos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Widget de iPhone: añade **Backup status**, inicia una copia para fijar el nombre del espacio de trabajo, verifica el espacio de trabajo activo en dosya y consulta la actividad en directo durante la ejecución. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El widget requiere una compilación firmada de producción o desarrollo con el destino **BackupWidget** y el grupo de aplicaciones compartido. No está disponible en Expo Go.

## Pasos

1. Mantén pulsada la pantalla de inicio del iPhone, elige **Edit** y **Add Widget** y busca dosya.
2. Elige **Backup status** en tamaño pequeño o mediano. No se declaran los tamaños extragrandes ni widgets de pantalla bloqueada.
3. Abre dosya e inicia sesión. La aplicación puede crear de inmediato los datos compartidos, pero el nombre del espacio de trabajo queda vacío hasta iniciar un análisis.
4. Inicia una copia de seguridad pequeña y compara **Backing up** en el widget con el progreso de dosya.
5. Consulta la pantalla bloqueada o Dynamic Island para ver la actividad en directo si iOS 16.2 o posterior permite estas actividades.
6. Completa la ejecución, vuelve a abrir el widget y consulta la última copia. Abre dosya para verificar el espacio de trabajo activo: el nombre en reposo se conserva del último análisis.

### Datos de los tamaños pequeño y mediano

El pequeño muestra **dosya.dev**, almacenamiento libre dentro del círculo, **Backing up** o **Protected** y la hora de la última ejecución. El mediano nombra el espacio de trabajo y muestra el porcentaje usado, **Free**, **Used** y **Progress** con **Speed now**, o **Last backup** con **Last speed**.

Al usar el 90 % del almacenamiento, el círculo y el dato de espacio libre toman el color de aviso. Los datos de almacenamiento o última ejecución ausentes muestran un guion. El widget toma las paletas clara y oscura del tema activo de dosya y elige la que coincide con el aspecto del iPhone.

### Actualización y actividad en directo

dosya pide a WidgetKit actualizar de inmediato al cambiar la fase, el tema, el espacio de trabajo activo o al acabar una ejecución. Los demás envíos de progreso se limitan a uno cada 15 segundos. La cronología prevé una actualización de respaldo tras 30 minutos. El almacenamiento viene de la consulta del espacio de trabajo activo. `workspaceName` solo se fija al iniciar el análisis y se conserva en reposo. Puede estar vacío antes de la primera ejecución o quedar desactualizado y no coincidir con el almacenamiento tras cambiar de espacio de trabajo en reposo.

La actividad en directo solo se inicia si el total de elementos es positivo. Se actualiza como máximo cada 3 segundos salvo cambio de fase y acaba al vaciarse la ejecución. iOS puede desactivarla. Que no aparezca no significa por sí solo que la copia de seguridad se haya detenido. Compruébalo en la aplicación.

## Resultado esperado

El widget de inicio refleja los últimos datos compartidos en el tamaño y tema elegidos. dosya confirma el espacio de trabajo de destino activo. Durante una ejecución compatible, la actividad en directo muestra el progreso por separado. Al completarse, el widget muestra protección y datos de la última copia de seguridad.

## Guías relacionadas

- [Supervisa la copia de seguridad](/files/mobile-backup-progress)
- [Resuelve pausas en segundo plano](/troubleshooting/mobile-background-backup)
