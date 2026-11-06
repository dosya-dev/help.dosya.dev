---
{
  "articleId": "hc-live-photos",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona Fotos en directo y archivos emparejados",
  "summary": "Identifica parejas de Fotos en directo, reproduce su movimiento, mueve o copia ambos archivos y evita separar imagen y vídeo al eliminar o descargar.",
  "category": "files",
  "articleSlug": "live-photos",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/api/src/lib/repo/repo-d1/live-pairs.ts, apps/web/src/components/live-photo-stage.tsx, apps/web/src/lib/live-photos.ts y apps/web/src/pages/files.tsx. No se movió ni eliminó contenido multimedia ni se realizó ninguna acción en producción.",
  "related": [
    "hc-preview-files",
    "hc-download-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Fotos en directo",
    "archivos multimedia emparejados",
    "vídeo HEIC",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0d1f9d0a8ef7e0bb96ceea34af02c26f2674dd09e6986f2fa5d45e52779c8f0"
}
---
dosya deduce una pareja de Foto en directo si un archivo de imagen HEIC, HEIF, JPG o JPEG y un MOV o MP4 comparten carpeta y nombre sin extensión, sin distinguir mayúsculas. El vídeo no puede superar 40 MiB. La pareja se recalcula con el listado actual; no se guarda permanentemente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/live-photos-workflow-map-2026-10-14.webp" alt="Fotos en directo: emparejamiento por nombre sin extensión, reproducción, traslado de ambos, descargas separadas y casilla para eliminar el vídeo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba el nombre y tamaño del vídeo emparejado antes de mover, descargar o eliminar cualquiera de los componentes. <a class="workflow-map-full" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Conserva ambos en la misma carpeta con el mismo nombre sin extensión, como IMG_0042.HEIC e IMG_0042.MOV. Renombrar o mover solo uno rompe la pareja en el siguiente listado.
- Si varios vídeos compatibles comparten nombre sin extensión, se elige el ID menor. Uno de más de 41.943.040 bytes sigue como vídeo normal, sin asociarse como movimiento.
- La pareja ocupa almacenamiento como dos archivos independientes. Descargar la imagen no descarga automáticamente el vídeo.

## Pasos

1. Busca la imagen con la insignia **Foto en directo**. La cuadrícula y la tira del visor agrupan ambos archivos en un solo elemento; la lista mantiene el vídeo justo debajo de la foto con **Vídeo de Foto en directo**.
2. Abre la imagen. En la web, pasa el puntero para reproducir el movimiento una vez sin sonido o elige **Reproducir foto en directo**. Salir pausa y rebobina; con movimiento reducido, solo lo inicia el botón.
3. En el móvil, mantén pulsado 400 ms para reproducir mientras pulsas, o toca **En directo** para reproducir una vez. El vídeo no tiene sonido ni se repite.
4. Abre **Detalles** y busca **Vídeo de Foto en directo**. Confirma nombre y tamaño; usa **Descargar** de esa fila y **Descargar** de la foto para obtener la pareja local completa.
5. Mover o copiar la foto pide mover o copiar el vídeo por separado. Verifica ambos en el destino: la segunda solicitud puede fallar tras completarse correctamente la primera.
6. Al eliminar normalmente, deja **También eliminar _nombre del vídeo_** marcado para enviar ambos a la papelera. Desmárcalo solo si quieres conservar el vídeo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visor de imágenes de dosya con la foto fija bajo la capa de movimiento de una Foto en directo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La imagen sigue visible cuando acaba el movimiento o no se puede cargar el vídeo emparejado. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Fallos y acciones irreversibles

Si no carga el vídeo, **Reproducir foto en directo** se desactiva con **Vídeo no disponible** y la imagen sigue utilizable. Copiar puede indicar **Copiado** con **Se ha copiado la foto, pero no se ha podido copiar su vídeo.** Eliminar puede indicar **Eliminado** con **Se ha eliminado la foto, pero no se ha podido eliminar su vídeo.** Examina ambas carpetas tras un resultado parcial.

La eliminación definitiva nunca incluye automáticamente un vídeo recordado: el listado de papelera no expone campos de pareja. Elimina definitivamente cada componente deseado de forma explícita; no se puede deshacer. La eliminación normal conserva cada archivo en la papelera y sigue ocupando almacenamiento hasta su eliminación definitiva.

## Resultado esperado

La imagen se identifica como Foto en directo, el movimiento usa su vídeo y ambos llegan a la carpeta o papelera deseadas si se solicita. Las descargas separadas siguen siendo archivos locales separados.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Descarga archivos](/uploading/download-files)
- [Mueve archivos](/files/move-and-rename)
