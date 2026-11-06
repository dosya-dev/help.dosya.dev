---
{
  "articleId": "hc-mobile-file-save-destination",
  "locale": "es",
  "revision": 1,
  "title": "Guarda un archivo móvil en la carpeta deseada del dispositivo",
  "summary": "Guarda un archivo de dosya en el destino móvil correcto según el tipo y la plataforma, con el límite de escritura directa de 64 MiB de Android y los estados de cancelación.",
  "category": "files",
  "articleSlug": "mobile-file-save-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/downloadModel.ts y apps/mobile/src/files/downloadControl.ts. No se probó en producción; esta revisión está pendiente de publicación. Comprobación puntual del pie el 23/10/2026: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel de apps/mobile/src/files/downloadModel.ts:171; en reposo dice Descargar, distinto de Guardar en la alternativa del visor de vídeo. Sin cambios de comportamiento.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "destino para guardar archivos en el móvil",
    "Detalles del manejo de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "da0773e67259cb3f7d16630dadef373ef5dbb93d974830139ccb27592ddf144d"
}
---
La acción **Descargar** del visor descarga primero el archivo completo en la caché de dosya y luego elige el destino del dispositivo según el tipo de archivo, la plataforma y el tamaño.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" alt="Guardado móvil: progreso de descarga, escritura completada en Gallery o carpeta de Android, entrega al panel del sistema para archivos no multimedia de iOS o de Android mayores de 64 MiB y verificación externa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guardado móvil: inicia **Download**, sigue la vía de tu plataforma, distingue una escritura completada en Gallery o carpeta de Android de la entrega al panel del sistema y verifica la copia externa. <a class="workflow-map-full" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Fotos y vídeos van a la fototeca en ambas plataformas. Otros archivos usan el selector de carpetas de Android hasta 64 MiB inclusive; los mayores en Android y los no multimedia de iOS usan el panel para compartir del sistema.

## Pasos

1. Abre el archivo y confirma nombre, tamaño, tipo e insignia de bloqueo.
2. Toca **Descargar** en las acciones del visor; en solo lectura está desactivado.
3. Observa el círculo durante la preparación, la descarga y el guardado; si lo tocas mientras está activo, vuelve a mostrar el progreso sin duplicar la transferencia.
4. Para imagen o vídeo, concede acceso a la fototeca y busca en Photos o Gallery.
5. Para otro archivo, elige la carpeta de Android si se ofrece, o **Save to Files** u otro destino en el panel de iOS o del sistema.
6. Verifica el guardado fuera de dosya. Si aparece **Elige dónde guardarlo**, completa el panel del sistema antes de comprobar el destino.

### El límite de 64 MiB de Android

La escritura con Storage Access Framework de Android exige mantener una representación base64 en la memoria de JavaScript. Para evitar un cierre por falta de memoria, los archivos mayores de 64 × 1024 × 1024 bytes omiten la escritura directa en carpetas y abren el panel del sistema con transferencia en flujo y **Es demasiado grande para guardarlo directamente. Elige dónde guardarlo.**.

En el guardado directo de Android, cancelar el selector devuelve **No se ha elegido ninguna carpeta.** y quita la fila de transferencia. Al guardar multimedia, denegar permiso devuelve **dosya necesita permiso para añadir fotos a tu galería.**

### Controles de transferencia

Cancelar mientras se descargan bytes detiene la tarea registrada. Pulsar un estado de error reinicia la transferencia. El estado completado aparece brevemente y vuelve a **Descargar**. Un archivo sin restricciones ya en caché puede evitar otra descarga de la red.

La copia exportada es independiente del archivo del espacio de trabajo. Renombrarla, editarla o eliminarla en el dispositivo no actualiza dosya; mover el archivo de la nube a la papelera no elimina la copia exportada.

## Resultado esperado

El archivo multimedia llega a Gallery; un archivo de Android de hasta 64 MiB, a la carpeta elegida. Para archivos no multimedia de iOS o de Android mayores de 64 MiB, dosya solo confirma su entrega al panel del sistema; verifica que se complete en el destino externo. El original sigue igual en la nube, disponible según los permisos de su espacio de trabajo.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga un archivo en el móvil](/files/mobile-download-file)
