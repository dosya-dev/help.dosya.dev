---
{
  "articleId": "hc-image-editor",
  "locale": "es",
  "revision": 1,
  "title": "Edita una imagen en la aplicación web",
  "summary": "Abre el editor de imágenes desde una vista previa de dosya, recorta o anota, guarda una versión nueva y recupera el proceso si falla la carga o el guardado.",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas el 15/10/2026: apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, el flujo de sesiones de subida y src/pages/image-editor.astro. No se usó el editor con archivos de producción.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-preview-image-load-failure",
    "hc-web-command-search"
  ],
  "keywords": [
    "editor de imágenes en línea",
    "editar imagen en almacenamiento en la nube",
    "recortar imagen en línea",
    "anotar imagen",
    "historial de versiones de imagen",
    "editor de fotos en el navegador"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab35c273347481f8556fda491eea5892b60adcd3a112fcfc5f27abdbf9fd87fb"
}
---
dosya permite editar imágenes compatibles desde su vista previa web sin descargarlas y volver a subirlas. Incluye recorte, giro, cambio de tamaño, anotaciones, dibujo, filtros, ajustes, pegatinas y marcos. Si se guarda correctamente, el resultado se sube como **versión nueva del mismo archivo**.

La vista previa ofrece **Editar** para archivos con extensión PNG, JPG/JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC y HEIF. La decodificación depende del navegador y los bytes del archivo. TIFF y DNG no se abren en este editor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="Edición de imágenes en la web: abre la vista previa del archivo y comprueba la versión recién guardada en el inspector." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma el nombre, haz un cambio visual acotado y verifica la versión nueva antes de compartir o eliminar revisiones anteriores. <a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: edita y guarda una imagen

1. Abre **Archivos**, elige el espacio de trabajo y la carpeta previstos y selecciona la imagen para abrir la vista previa.
2. Confirma el nombre completo y la versión actual antes de elegir **Editar** en la barra superior.
3. Espera a que el editor cargue el archivo. Usa el control de recorte, giro, anotación, filtro, ajuste, pegatina o marco que necesites.
4. Revisa la imagen completa con un zoom adecuado y deshaz cambios accidentales antes de procesarla.
5. Usa una vez la acción de guardar o procesar y espera a **Guardado — Imagen guardada como versión nueva.**
6. Abre **Versiones** en el inspector, elige la entrada más reciente y compárala con la anterior antes de distribuir el archivo editado.

## Guardado y conservación

El guardado crea una sesión de subida para el ID del archivo existente y envía los bytes de la imagen procesada como otra versión. El nombre sigue ligado al mismo registro. Los enlaces y la ubicación en el espacio de trabajo siguen apuntando a ese archivo, aunque cambie la vista previa más reciente.

Guardar no borra de inmediato los bytes anteriores. Usa **Versiones** para revisar o restaurar una versión. Se aplica la política de conservación de versiones de la cuenta: por defecto se conservan las diez más recientes. Free conserva el historial siete días. Los planes de pago actuales no tienen límite de tiempo. Los bytes procesados siguen sujetos a los límites de almacenamiento y subida.

Cerrar con la X antes de procesar descarta el estado no guardado del editor. Si el cambio importa, guárdalo antes de cerrar o anota los ajustes para poder reproducirlos.

## Solución de problemas: mensajes exactos

**Editor no disponible — Editor de imágenes no disponible.** Actualiza una vez y vuelve a abrir el archivo. Si el detalle menciona un error de carga o estado HTTP, consérvalo para soporte. Confirma que la extensión sea compatible y que la cuenta pueda leer el original.

**No se pudo subir — No se pudo iniciar la subida**. La salida procesada no empezó a guardarse. Comprueba el permiso de subida, almacenamiento disponible, política del espacio de trabajo y bloqueos del archivo antes de reintentar.

**No se pudo guardar — No se pudo guardar.** Mantén abierto el editor si puedes. Comprueba la conexión y el margen disponible de almacenamiento. Antes de reintentar, confirma que no haya una versión nueva: repetir un guardado completado puede crear otra.

**La nueva vista previa parece igual.** Abre **Versiones** y compara el número de versión. Si existe la nueva entrada pero se ven píxeles en caché, actualiza la vista previa.

## Resultado esperado

La vista previa más reciente muestra los píxeles editados. Versiones incluye una entrada numerada más nueva. La imagen anterior sigue disponible para comparar o restaurar mientras lo permita la conservación.

## Preguntas frecuentes

### ¿Editar crea otro archivo?

No. La imagen procesada es una versión nueva del archivo existente. Si necesitas dos archivos con nombres independientes, haz primero una copia.

### ¿Puedo restaurar la imagen original?

Sí, mientras la versión siga dentro del plazo de conservación de la cuenta. Comprueba la versión concreta en Versiones antes de restaurarla.

## Guías relacionadas

- [Usa los controles de imagen, audio y vídeo](/files/media-preview-controls)
- [Revisa el historial y restaura versiones](/files/version-history)
- [Resuelve una vista previa de imagen que no carga](/files/preview-image-load-failure)
- [Abre la búsqueda global con Command-K o Ctrl-K](/files/search-with-command-k)


