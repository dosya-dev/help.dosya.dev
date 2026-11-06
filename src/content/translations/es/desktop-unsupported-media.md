---
{
  "articleId": "hc-desktop-unsupported-media",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona archivos multimedia no compatibles en escritorio",
  "summary": "Si la vista previa de escritorio no muestra un archivo multimedia, descárgalo, abre la copia en una aplicación compatible y confirma que el original de la nube no cambia.",
  "category": "desktop",
  "articleSlug": "desktop-unsupported-media",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026 con apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/OfficePreview.tsx y apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx. No se repitieron descargas multimedia de producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "multimedia no compatible en escritorio",
    "reproducción multimedia en escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "4cb1bc7daa4c61cc3881f8c0c65e5f860f90a0913c6fcf70263980930638be8c"
}
---
Una vista previa puede fallar aunque el archivo guardado esté intacto. Descárgalo mediante dosya y abre esa copia en una aplicación compatible con su códec o formato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" alt="Multimedia no compatible en escritorio: lee el mensaje del visor, elige Descargar, guarda y abre el archivo fuera de dosya para verificarlo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Trata una vista previa no compatible como un límite de representación. Usa el archivo descargado para verificarlo. <a class="workflow-map-full" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Confirma el nombre, la extensión, el tamaño y el espacio de trabajo del archivo elegido. Tu rol necesita `download_files`. Sin ese permiso, no puedes usar la acción de recuperación aunque veas los metadatos.

El visor puede mostrar **No se puede previsualizar este tipo de archivo. Descarga el archivo.** Office, vídeo y audio tienen mensajes de alternativa propios. El texto mayor de 2 MiB no se previsualiza aquí. El color de sintaxis se limita a 300 × 1024 unidades de código UTF-16.

## Pasos

1. Abre el archivo multimedia en el visor de escritorio y anota el mensaje exacto de vista previa o decodificación. No des por corruptos los bytes guardados.
2. Compara la extensión y el tamaño con el original o comprobante esperado de subida a dosya.
3. Elige **Descargar** y un destino local de confianza en el diálogo para guardar.
4. Espera el aviso **Descargado**, anota la ruta y usa **Mostrar en carpeta** si hace falta.
5. Abre la copia guardada en una aplicación local compatible y prueba su contenido multimedia, de documento o texto.
6. Vuelve a dosya y confirma que la ruta y los metadatos del original no cambiaron al descargar.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="«Gestiona archivos multimedia no compatibles en escritorio»: página de la aplicación de escritorio de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>«Gestiona archivos multimedia no compatibles en escritorio»: página de la aplicación de escritorio de dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una descarga correcta no es destructiva: crea una copia local sin cambiar el original de la nube. La aplicación no ofrece **Open with** para esta alternativa. Abre la copia fuera de dosya después de guardarla.

## Resultado esperado

La copia local se abre en una aplicación compatible y coincide con el archivo esperado. El original sigue en su ruta de la nube: descargar no lo mueve, renombra ni elimina.

Si aparece **No se pudo descargar**, revisa `download_files`, espacio en disco y conexión. Si el archivo falla también en otra aplicación, puede necesitar una nueva subida desde un original comprobado.

## Guías relacionadas

- [Usa las vistas previas multimedia](/files/media-preview-controls)
- [Gestiona la cola de reproducción](/files/audio-queue)
