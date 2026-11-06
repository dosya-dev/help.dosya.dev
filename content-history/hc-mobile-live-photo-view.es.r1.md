---
{
  "articleId": "hc-mobile-live-photo-view",
  "locale": "es",
  "revision": 1,
  "title": "Ve una Foto en directo en el móvil",
  "summary": "Reproduce una Foto en directo con un toque o una pulsación de 400 ms. Conoce la reproducción única sin sonido y cómo detectar que falta el contexto de la pareja.",
  "category": "files",
  "articleSlug": "mobile-live-photo-view",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/LivePhotoStage.tsx, apps/mobile/src/files/livePhotos.ts y apps/mobile/src/files/FileRow.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "ver Foto en directo en el móvil",
    "Multimedia en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "70fc52239f115fc537bf6e5455c3a3f8a3cbd139c94507e78d1714d5829335c5"
}
---
dosya solo muestra una Foto en directo si la fila del listado de archivos identifica su vídeo emparejado. La imagen aparece de inmediato; la capa de movimiento solo se monta mientras se reproduce.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" alt="Foto en directo: insignia Live en Files, imagen fija, pulsación de 400 ms o toque en LIVE, movimiento sin sonido y comprobación de la pareja." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Foto en directo: abre la imagen desde el listado de archivos, confirma **Live**, mantén pulsado 400 ms o toca **LIVE**, observa el movimiento sin sonido y verifica la pareja. <a class="workflow-map-full" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La cuadrícula oculta el vídeo bajo la foto. La lista muestra la foto con una insignia **Directo** y coloca justo debajo una fila **Vídeo de Foto en directo** con sangría.

## Pasos

1. Abre **Archivos** en el espacio de trabajo deseado y busca una foto con **Directo**.
2. Ábrela desde esa lista para que el visor reciba el ID del vídeo emparejado.
3. Espera a que cargue la imagen y mantenla pulsada durante 400 milisegundos.
4. Sigue pulsando para ver el movimiento sin sonido; al soltar, la reproducción se pausa de inmediato.
5. Como alternativa, toca **En directo** para reproducir una vez desde el inicio.
6. Vuelve a la lista y confirma que la foto y su fila **Vídeo de Foto en directo** formen la pareja esperada.

### Comportamiento de reproducción

El movimiento no tiene sonido, no se repite y empieza en cero cada vez. El reproductor nativo detecta el final y vuelve automáticamente a la foto. El vídeo usa `contain`: ni la foto ni el movimiento se recortan para llenar la vista.

Abrir un archivo por enlace directo, notificación o búsqueda puede no aportar el contexto de pareja de la lista de carpeta. El punto de conexión de detalles no incluye `live_video_id`; dosya muestra una imagen normal aunque el servidor tenga una pareja en otro lugar.

### Movimiento ausente o incorrecto

Si no hay insignia **Directo** ni fila de vídeo emparejado, confirma que ambos archivos existan en el espacio de trabajo y abre la foto desde la lista de la carpeta. No basta con subir un vídeo corto aparte; la API debe haber emparejado los ID.

Mover la foto a la papelera desde el visor pregunta **¿Eliminar la foto?** y **¿Eliminar también el vídeo de la Foto en directo?** Elige **Conservar vídeo** o **Eliminar ambos** conscientemente. La decisión de eliminar es independiente de la reproducción.

## Resultado esperado

La foto se abre de inmediato. Mantener la foto pulsada durante 400 ms o tocar **En directo** reproduce una vez su movimiento sin sonido; al soltar o acabar vuelve la foto. Sin pareja o contexto, se muestra una vista previa de imagen normal.

## Guías relacionadas

- [Usa vistas previas multimedia](/files/media-preview-controls)
- [Descarga en el móvil](/files/mobile-download-file)
