---
{
  "articleId": "hc-mobile-image-zoom-pan",
  "locale": "es",
  "revision": 1,
  "title": "Zoom y desplazamiento de imágenes en el móvil",
  "summary": "Consulta la imagen completa en el móvil. El zoom con pellizco y el arrastre no están implementados; usa Descargar o Compartir por… para examinar detalles.",
  "category": "files",
  "articleSlug": "mobile-image-zoom-pan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/src/files/saveToDevice.ts. No se probó en producción; revisión pendiente de publicación. Comprobación concreta de etiquetas del pie el 23/10/2026: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel de apps/mobile/src/files/downloadModel.ts:171; la acción del visor de imágenes sin transferencia en curso es Descargar. ImageStage no tiene una alternativa Save independiente. El comportamiento no cambió.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "zoom y desplazamiento de imágenes en el móvil",
    "Contenido multimedia en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e84f235c37b0f93a85ab03be601eadd15bc8d02b797a8b817e1ee1ec4551d9"
}
---
La vista móvil actual ajusta la imagen completa dentro del visor con `contain`. No implementa zoom con pellizco ni arrastre para desplazar: esos gestos no muestran más detalle dentro de dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" alt="Examina imágenes en el móvil: vista completa, toque para ocultar controles, ausencia de zoom con pellizco, Descargar o Compartir por… y examen en otra aplicación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examina imágenes en el móvil: abre la vista completa, oculta controles para ganar espacio, reconoce el límite de zoom, exporta si se permite y verifica detalles fuera de dosya. <a class="workflow-map-full" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El visor indica las dimensiones originales en píxeles tras cargar bien la imagen nativa. Puede guardar imágenes sin restricciones en disco; las de solo lectura o bloqueo completo solo usan caché de memoria.

## Pasos

1. Abre la imagen y confirma el nombre, el tipo, el tamaño y el distintivo de bloqueo.
2. Espera a que desaparezca el indicador y lee las dimensiones medidas en los metadatos.
3. Toca la imagen una vez para ocultar los controles superiores e inferiores y aprovechar toda el área de ajuste a pantalla.
4. No dependas de pellizcar o arrastrar: la vista publicada no tiene controles de zoom o desplazamiento.
5. Si se permite descargar, usa **Descargar** o **Más** → **Compartir por…** y abre la copia local en una aplicación de fotos con zoom detallado.
6. Compara el detalle con el nombre y las dimensiones originales antes de actuar sobre el archivo en la nube.

### Si la imagen no se decodifica

El visor distingue fallos de transferencia y decodificadores no compatibles. Si falla la obtención de bytes, ofrece **Reintentar**. Guarda los formatos que el móvil no decodifique y ábrelos en una aplicación compatible en vez de reintentar sin parar. Android puede no decodificar TIFF o HEIC antiguos aunque dosya reconozca el archivo como imagen.

**Solo lectura** desactiva Descargar y Compartir por… deliberadamente. La imagen puede seguir mostrándose en una vista reducida y se pueden hacer capturas. Una imagen con bloqueo completo requiere desbloqueo antes de acceder a sus bytes.

### Deslizar cambia de archivo

Desde una lista de carpeta, deslizar en horizontal pasa a archivos vecinos; no desplaza la imagen actual. Pueden precargarse imágenes a ambos lados, pero solo la página activa carga su vista completa. Confirma el archivo actual por el panel inferior o el nombre.

## Resultado esperado

dosya muestra la imagen completa sin recortar e indica sus dimensiones al decodificarla con éxito. Para ampliar detalles necesitas un visor externo tras Descargar o Compartir por… si está permitido. Los archivos restringidos siguen visibles sin control de exportación.

## Guías relacionadas

- [Usa vistas previas multimedia](/files/media-preview-controls)
- [Descarga en el móvil](/files/mobile-download-file)
