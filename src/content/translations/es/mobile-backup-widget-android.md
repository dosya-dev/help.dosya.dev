---
{
  "articleId": "hc-mobile-backup-widget-android",
  "locale": "es",
  "revision": 1,
  "title": "Añade el widget de copia de seguridad de dosya en Android",
  "summary": "Añade el widget de copia de seguridad al inicio de Android. Interpreta sus tamaños pequeño y mediano, actualización, datos antiguos, aviso de almacenamiento y acción al tocarlo.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-android",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/modules/dosya-backup-status/android/src/main/AndroidManifest.xml, apps/mobile/modules/dosya-backup-status/android/src/main/res/xml/backup_widget_info.xml, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/BackupWidgetProvider.kt, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/WidgetRenderer.kt, apps/mobile/src/backup/statusBridge.ts. No se probó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "widget de copia de seguridad móvil Android",
    "Estado y widgets de la copia de seguridad móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "44764af822b2b9e05f5ea6dbf08a6ddc227db2724a17ed26d526a48af9f586c4"
}
---
El widget de inicio de Android está registrado como **dosya backup** y se puede redimensionar horizontal o verticalmente. Muestra el tamaño mediano si el ancho mínimo comunicado es de 180 dp o más. Con menos ancho, muestra el pequeño.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" alt="Widget de Android: entrada de copia de seguridad de dosya, tamaño pequeño o mediano, ejecución que fija el nombre del espacio de trabajo y comprobación en la aplicación cuando nombre y almacenamiento pueden diferir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Widget de Android: coloca **dosya backup**, inicia una copia para fijar el nombre del espacio de trabajo, compara los datos de ambos tamaños y verifica el espacio de trabajo actual en la aplicación. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Es un widget nativo de Android. Requiere una compilación de producción o con cliente de desarrollo que incluya `dosya-backup-status`. Expo Go no puede cargar ese módulo nativo.

## Pasos

1. Mantén pulsada una zona vacía del inicio de Android y abre **Widgets** en el lanzador.
2. Busca **dosya backup** bajo dosya y arrástralo al inicio.
3. Ajusta el widget a un tamaño pequeño o a un ancho de al menos 180 dp para ver los datos del tamaño mediano.
4. Abre dosya e inicia sesión. Puede publicar datos de inmediato, pero el nombre del espacio de trabajo queda vacío hasta iniciar un análisis de copia de seguridad.
5. Inicia una copia pequeña. Compara **Backing up**, el progreso y la velocidad actual con la pantalla de copia de seguridad.
6. Toca el widget para abrir dosya y verificar allí el espacio de trabajo activo y la transferencia. No confirmes el destino solo con el nombre del widget.

### Qué muestra cada tamaño

La tarjeta pequeña muestra **dosya.dev**, un círculo de almacenamiento, **Backing up** o **Protected** y la hora de la última ejecución, si existe. La mediana añade el nombre del espacio de trabajo, **Free**, **Used** y, en curso, **Progress** con **Speed now**, o en reposo, **Last backup** con **Last speed**.

El círculo usa el color de aviso al llegar al 90 % de almacenamiento usado. Si faltan datos, muestra un guion, sin inventar un porcentaje. Sin datos compartidos, indica **Open dosya to see your backup**.

### Actualización y datos desactualizados

Los cambios de fase, espacio de trabajo activo y tema y las ejecuciones completadas se envían de inmediato. El progreso normal se limita a un envío cada 15 segundos. Cambiar de espacio de trabajo cambia la consulta de almacenamiento, pero no fija `workspaceName`. El nombre se escribe solo al iniciar un análisis y se conserva al volver al reposo. Antes de la primera ejecución puede estar vacío. Tras cambiar de espacio de trabajo en reposo, puede quedar desactualizado o no coincidir con el almacenamiento activo. Android considera antiguo un estado activo de más de 3.600 segundos y muestra **Protected**, sin afirmar que una transferencia de hace una hora siga en curso.

El widget sigue el modo claro u oscuro del teléfono con ambas paletas del tema activo de dosya. Tocar cualquier parte de la tarjeta abre la aplicación. No tiene botón de pausa ni reintento.

## Resultado esperado

El widget muestra los últimos datos publicados de copia de seguridad, el almacenamiento del espacio de trabajo activo y los datos actuales o de la última ejecución. Confirma el destino en dosya si el nombre está vacío o difiere del espacio de trabajo activo. Se actualiza tras eventos relevantes, sigue el tema del sistema y abre dosya al tocarlo.

## Guías relacionadas

- [Supervisa la copia de seguridad](/files/mobile-backup-progress)
- [Resuelve pausas en segundo plano](/troubleshooting/mobile-background-backup)
