---
{
  "articleId": "hc-lightroom-configure-publish-service",
  "locale": "es",
  "revision": 1,
  "title": "Configura el servicio de publicación de dosya para Lightroom",
  "summary": "Configura los controles de salida de imagen, destino, eliminación, selección y concurrencia del servicio de publicación de dosya antes de publicar una galería.",
  "category": "integrations",
  "articleSlug": "lightroom-configure-publish-service",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado frente a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/README.md el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "configurar servicio de publicación de Lightroom",
    "publicación de galerías de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e55173f9fc61a5aca3dc6a95acbe1c849176548c2cf79b18f21442506b086be"
}
---
El servicio **dosya.dev** de Lightroom Classic controla los JPEG generados y cómo se corresponden las colecciones con dosya. Sus valores iniciales favorecen las galerías web. Revisa antes de publicar las opciones de eliminación y selección del cliente: tienen efectos duraderos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" alt="Cuatro pasos para configurar el servicio de publicación de dosya para Lightroom: abre dosya.dev y confirma usuario y espacio de trabajo. Elige si conservar el archivo o moverlo a la papelera al quitar una foto. Ajusta Uploads at once de 1 a 4, con 3 por defecto. Guarda la salida JPEG con calidad 85 y lado largo 2560." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Abre el servicio de publicación dosya.dev y confirma usuario y espacio de trabajo» y acaba en «Guarda los ajustes de salida JPEG, comprueba calidad 85 y lado largo 2560». <a class="workflow-map-full" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre Publishing Manager de Lightroom Classic, añade o edita el servicio **dosya.dev** y confirma que la línea de cuenta indica el usuario y espacio de trabajo previstos.
2. En **dosya options**, configura **Folder in dosya**. La raíz por defecto es `Lightroom`. Cada colección publicada se convierte en subcarpeta y los conjuntos de colecciones añaden segmentos superiores a la ruta.
3. Elige **When a photo is removed**: **Hide it from the gallery (keep the file)** o **Hide it and move the file to dosya trash**. Ninguna opción elimina definitivamente el archivo.
4. Decide si la sincronización debe **Set the Pick flag** o **Set color label**. Los valores disponibles son Red, Yellow, Green, Blue y Purple.
5. Ajusta **Uploads at once** de 1 a 4. Por defecto es 3. Redúcelo si la conexión es lenta o inestable, en vez de cambiar la calidad para diagnosticar fallos de transporte.
6. Revisa los ajustes de salida de Lightroom y guarda. Los valores iniciales son JPEG con calidad 85, sRGB, lado largo de 2560 píxeles, sin ampliar, solo metadatos de derechos de autor y ubicación eliminada.

**Salida admitida.** El servicio acepta JPEG en sRGB y no publica vídeo. Requiere Lightroom Classic 10 o posterior. La aplicación Lightroom en la nube no puede cargar este complemento.

**Ámbito de la credencial.** Conectar crea una clave de API de acceso completo fijada al espacio de trabajo elegido. El miembro que autoriza debe carecer de restricción por carpeta y poder subir archivos, crear carpetas y enlaces para compartir.

## Resultado esperado

El servicio sigue en Publish Services con la raíz de dosya, la política de eliminación, las marcas de selección, la concurrencia y los ajustes de imagen elegidos, listo para fotos nuevas o modificadas.

## Guías relacionadas

- [Conecta un catálogo de Lightroom](/integrations/lightroom-connect-catalog)
- [Crea un enlace para compartir](/sharing/create-link)
