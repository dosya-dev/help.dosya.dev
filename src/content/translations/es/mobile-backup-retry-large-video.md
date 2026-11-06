---
{
  "articleId": "hc-mobile-backup-retry-large-video",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta un vídeo grande en la copia de seguridad móvil",
  "summary": "Averigua por qué se omitió un vídeo grande, cambia el límite de tamaño de la copia de seguridad móvil y conoce la limitación actual de reintento antes de darlo por copiado.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-large-video",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026: apps/mobile/app/backup-failed.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/ledger.ts. No se probó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "reintentar vídeo grande copia de seguridad móvil",
    "Recuperación de la copia de seguridad móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "25d7c37545a93236697cefb989221e5a2c021ca14d28ceb960e1d7449ed9920f"
}
---
Un vídeo que supera el límite configurado se registra como `skipped_large`, no como error de subida. La aplicación móvil muestra la fila omitida y el ajuste de tamaño, pero su registro actual no vuelve a poner en cola una fila ya omitida al cambiar ese ajuste.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" alt="Copia de seguridad de vídeos grandes: sección de tamaño de los elementos con errores, cambio del límite, nueva ejecución y ausencia actual de reintento para una fila ya omitida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Copia de seguridad de vídeos grandes: revisa **Skipped by your size limit**, elige un valor adecuado en **Skip large files**, vuelve a ejecutar la copia y recuerda que el cliente actual no restablece las filas ya omitidas. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Omitir archivos grandes** ofrece **Sin límite**, **Más de 200 MB**, **Más de 1 GB** y **Más de 5 GB**. Subir el límite puede admitir vídeos recién detectados, pero el reintento en lote solo afecta a las filas `error`.

## Pasos

1. Abre **Copia de seguridad**, toca el recuento **Error** y busca el vídeo en **Omitidos por tu límite de tamaño**.
2. Consulta el nombre, el tamaño en bytes y el mensaje guardado antes de cambiar las reglas de copia de seguridad.
3. Vuelve a **Ajustes de copia de seguridad**, abre **Omitir archivos grandes** y elige un límite superior al tamaño del vídeo o **Sin límite**.
4. Mantén seleccionados Vídeos y la carpeta del dispositivo que lo contiene. Confirma el espacio de trabajo de destino antes de otra ejecución.
5. Inicia otra copia de seguridad y observa **Pendiente**, el círculo y la actividad para ver los vídeos recién admitidos.
6. Si ese vídeo sigue en el recuento de omitidos, usa **Informar de estos errores** o contacta con soporte. El cliente publicado no permite restablecer una fila `skipped_large`.

### Por qué no aparece el reintento

La pantalla de errores ofrece a propósito **Cambiar el límite de tamaño** para las filas omitidas en vez del reintento en lote, que solo restablece filas `error`. En análisis posteriores, el coordinador también ignora los elementos ya marcados `skipped_large`. Cambiar el límite no vuelve a poner en cola esas filas históricas.

No borres el original del dispositivo durante las pruebas. El vídeo omitido no se ha copiado a dosya y no hay aviso de éxito ni fila completada que lo proteja.

### Otras condiciones que pueden pausar una transferencia grande

El límite de tamaño es independiente de las reglas de red y energía. Con **Solo con Wi-Fi**, puede aparecer **En pausa · esperando a que haya Wi-Fi**. Con **Solo mientras se carga**, puede esperar al cargador. Una ejecución manual puede empezar pese a las reglas de inicio, pero un cambio de red o cargador durante ella aún puede retener las subidas hasta que se restablezca la condición.

## Resultado esperado

Los vídeos nuevos por debajo del límite revisado pueden entrar en la cola de copia de seguridad. El vídeo ya omitido puede seguir como demasiado grande porque el cliente actual no restablece su fila. Considéralo sin copiar hasta verlo en **Archivos** en la nube y abrirlo correctamente.

## Guías relacionadas

- [Reintenta errores de copia de seguridad](/files/mobile-backup-retry-failed)
- [Resuelve problemas de copia en segundo plano](/troubleshooting/mobile-background-backup)
