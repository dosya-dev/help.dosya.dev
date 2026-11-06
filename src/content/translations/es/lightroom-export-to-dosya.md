---
{
  "articleId": "hc-lightroom-export-to-dosya",
  "locale": "es",
  "revision": 1,
  "title": "Exporta fotos desde Lightroom directamente a dosya",
  "summary": "Exporta fotos renderizadas de Lightroom a una carpeta de dosya. Controla subidas simultáneas y enlaces para compartir. Verifica el resumen final y los archivos en la nube.",
  "category": "integrations",
  "articleSlug": "lightroom-export-to-dosya",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión frente a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua y apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua el 14/10/2026. No se consultó el comportamiento de producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "exportar de Lightroom a dosya",
    "exportar y archivar desde Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "864e01bcd51401e93bc35a26cb7fcd6632ed9ef1581db760a6fe6a96bd16b6ca"
}
---
El servicio de exportación **dosya.dev** sube JPEG renderizados a una carpeta en la nube sin crear una colección publicada persistente de Lightroom. Si desactivas la galería de cliente, puedes pedir un enlace para compartir la carpeta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" alt="Cuatro pasos en Lightroom: abre Export con dosya.dev y verifica el espacio de trabajo conectado. Elige subir a una carpeta sin galería y pide un enlace para compartir solo si hace falta. Sigue Uploading X of N y mantén Lightroom abierto hasta acabar. Contrasta el resumen con nombres y tamaños de la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Abre Export con dosya.dev y verifica el espacio de trabajo conectado» y termina con «Contrasta el resumen de subida con nombres y tamaños de la nube». <a class="workflow-map-full" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige las fotos en Lightroom y abre Export con el servicio **dosya.dev**. Verifica la cuenta y el espacio de trabajo conectados antes de renderizar.
2. En **dosya options**, define **Upload to folder**. El valor por defecto `Lightroom Exports/<date>` sustituye el token de fecha al iniciar la exportación.
3. Deja desactivado **Create a client gallery from this export** para subir solo a una carpeta. Activa **Otherwise, create a share link for the folder** solo si los destinatarios necesitan un enlace.
4. Revisa JPEG, sRGB, tamaño y metadatos de salida. Fija **Uploads at once** entre 1 y 4. El valor por defecto es 3.
5. Pulsa **Export** y sigue `Uploading X of N (Y in flight)`. Se comprueban los nombres del destino para evitar crear sin aviso una versión de otro archivo del mismo nombre.
6. Lee el resumen `Uploaded N, failed N, not attempted N.`, si aparece. Abre la carpeta de destino en dosya y compara nombres, tamaños y total de elementos con las fotos elegidas.

**Protección de nombres.** Si falla el listado del destino sin detener el lote, Lightroom avisa de que solo pudo comparar nombres con los del lote y las fotos conocidas de la galería. Un archivo en la nube del mismo nombre puede haber recibido una versión nueva.

**Reintentos.** Una exportación normal no tiene cola **New Photos to Publish**. Para elementos fallidos o sin intentar, corrige la causa y vuelve a exportar esos originales. Antes, revisa la carpeta en la nube para evitar duplicar la operación.

## Resultado esperado

Cada foto renderizada correctamente aparece en la carpeta resuelta de dosya. Si pediste compartir, obtienes un enlace. Los recuentos finales explican qué elementos necesitan otro intento.

## Guías relacionadas

- [Configura la publicación desde Lightroom](/integrations/lightroom-configure-publish-service)
- [Reanuda una subida interrumpida](/uploading/progress-and-states)
