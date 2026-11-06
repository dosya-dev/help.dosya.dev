---
{
  "articleId": "hc-media-check-image-dimensions",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba las dimensiones de una imagen en dosya",
  "summary": "Consulta las dimensiones en el visor móvil, distingue el tamaño decodificado de los metadatos del servidor y evita confundir un derivado HEIC con los píxeles originales.",
  "category": "files",
  "articleSlug": "media-check-image-dimensions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/viewerModel.ts y apps/mobile/src/viewer/imageSource.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "comprobar dimensiones de imagen",
    "Consultar metadatos multimedia",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "85954e39fac94848b819dddf4366e835e330475a5e1e826e74dba6de06b46938"
}
---
El visor móvil de dosya obtiene las dimensiones del decodificador nativo cuando carga la imagen. La API de archivos no guarda ni devuelve un ancho y alto para esta indicación.

<figure class="help-screenshot"><a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp"><img src="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp" alt="Flujo en modo oscuro de cuatro pasos: Archivos, vista previa de imagen, dimensiones mostradas y comprobación tras recargar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La imagen del flujo indica que abras un archivo multimedia, compares la vista previa y los detalles, confirmes las dimensiones mostradas y vuelvas a abrir la vista. <a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Elige un archivo de prueba fiable**

Usa un JPEG o PNG para verificar los píxeles originales. El visor móvil puede mostrar una miniatura generada para HEIC: el ancho y alto indicados pueden corresponder al derivado decodificado y no al original intacto. Compáralos con el archivo de origen antes de usarlos para impresión, diseño o trabajo forense.

## Pasos

1. Abre **Archivos** en la aplicación móvil de dosya y elige la imagen. Confirma primero el nombre y la carpeta para no confundir un derivado de nombre parecido con el original.
2. Espera a que termine de cargar. El visor ajusta la foto completa sin recortarla para llenar la pantalla.
3. Lee los metadatos bajo el nombre. Si el decodificador indica el tamaño natural, dosya añade un valor como **4032 × 3024** junto al tamaño, tipo y fecha de creación.
4. Gira el dispositivo o ajusta el zoom si te ayuda, pero no interpretes el tamaño dibujado en pantalla como un nuevo número de píxeles. Esas operaciones no modifican el archivo.
5. Si la medida es crítica, descarga el original con un cliente autorizado y compara sus dimensiones con las del visor.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa web de Campaign overview.png con el panel Detalles abierto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra el visor común y el panel Detalles. Para esta tarea, consulta las dimensiones de la imagen decodificada en el visor móvil de dosya. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si no aparecen las dimensiones**

La etiqueta es dinámica y no aparece hasta que el cargador nativo da ambos valores distintos de cero. Si falla la red, la decodificación o el acceso, o el formato no es compatible, pueden quedar solo los metadatos del servidor. Reintenta al reconectar, confirma que el archivo no esté oculto ni bloqueado para el miembro y prueba un JPEG o PNG conocido.

El visor web de la imagen muestra la vista previa común y la distribución de **Detalles**, pero ese panel contiene la identidad y el almacenamiento del archivo, no las dimensiones decodificadas. Para esta tarea, usa los metadatos del visor móvil.

## Resultado esperado

Al decodificar una imagen compatible, el visor móvil muestra su ancho y alto en píxeles. Ver, girar o ampliar la imagen no cambia los bytes almacenados ni la versión.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Detalles del archivo](/files/file-details)
