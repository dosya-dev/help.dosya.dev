---
{
  "articleId": "hc-media-verify-video-duration",
  "locale": "es",
  "revision": 1,
  "title": "Verifica la duración del vídeo y los detalles del archivo",
  "summary": "Verifica la duración al cargar el reproductor móvil, compárala con la barra de reproducción y distingue datos del decodificador de los detalles del archivo almacenados.",
  "category": "files",
  "articleSlug": "media-verify-video-duration",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/viewerModel.ts y apps/mobile/src/files/download.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "verificar duración de vídeo",
    "Consultar metadatos multimedia",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "746921cfdecbab37258c5914ce9eda6002e15f6aa0068fdee8f82233006c737a"
}
---
La duración del vídeo en el visor móvil de dosya procede del reproductor activo cuando carga el estado multimedia. No es un campo de duración guardado en el registro general del archivo.

<figure class="help-screenshot"><a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp"><img src="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp" alt="Flujo en modo oscuro de cuatro pasos: archivo de vídeo, controles del visor, comparación de duración, comprobación de reproducción y recarga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Las tarjetas indican que abras un vídeo, compares la duración, el tamaño del archivo y el formato, reproduzcas un tramo controlado y vuelvas a abrir el resultado. <a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de comparar valores**

Confirma el nombre exacto, el tamaño y la versión actual del archivo. Las fechas de creación o modificación no son duraciones. El visor móvil obtiene una URL multimedia firmada y deja que el reproductor nativo, o VLC como alternativa, indique la duración si la plataforma puede decodificar el contenido.

## Pasos

1. Abre el vídeo desde **Archivos** en la aplicación móvil de dosya. Espera a que aparezcan el primer fotograma y los controles, en vez de consultar el estado de carga inicial.
2. Lee la duración que se añade a los metadatos del visor cuando es positiva. Compárala con el final de la barra de reproducción.
3. Ve a un punto cercano al final y reproduce un tramo breve. Así confirmas que la duración indicada y la parte reproducible corresponden a la misma versión actual.
4. Vuelve a los detalles y compara el nombre, el tamaño almacenado en bytes, el tipo y la versión. Esa vista general no tiene por qué mostrar la duración obtenida del decodificador.
5. Si la plataforma no puede decodificar el archivo, usa la acción de guardado permitida y examina la copia local con un reproductor compatible. Guardar crea otra copia en el dispositivo sin cambiar el archivo en la nube.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa web de Campaign overview.png con el panel Detalles abierto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra la vista previa general y Detalles. El reproductor móvil da la duración del vídeo cuando empieza a decodificarlo. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Si nunca aparece la duración**

Una conexión lenta, concesión de acceso multimedia caducada, códec no compatible o fallo del decodificador puede impedir la carga. El visor móvil espera 15 segundos al primer fotograma antes de mostrar **Sigue cargando**. Reintenta con una conexión estable y comprueba el acceso a la versión actual desbloqueada.

Que se reconozca la extensión no garantiza que el dispositivo admita su códec. La vista previa web de la imagen muestra metadatos comunes del archivo; para esta tarea, la duración debe proceder del reproductor móvil.

## Resultado esperado

El reproductor indica una duración finita que coincide con su barra de reproducción para el vídeo actual. La comprobación no cambia el archivo en la nube ni crea una versión.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Detalles del archivo](/files/file-details)
