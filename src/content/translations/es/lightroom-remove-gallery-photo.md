---
{
  "articleId": "hc-lightroom-remove-gallery-photo",
  "locale": "es",
  "revision": 1,
  "title": "Retira una foto de una galería de Lightroom",
  "summary": "Retira una foto de una galería de Lightroom, conserva su archivo o envíalo a la papelera recuperable y comprueba que los clientes ya no la ven.",
  "category": "integrations",
  "articleSlug": "lightroom-remove-gallery-photo",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/tests/delete_sort_test.lua y apps/api/src/pages/api/galleries/[id]/items/remove.ts. No se cambió Lightroom ni ninguna galería en producción. Comprobación puntual del 23/10/2026: apps/web/src/components/files-sidebar.tsx usa common.label.deleted para el filtro de archivos recuperables de la nube. Solo se corrigió el control citado del propietario de Trash a Deleted; el comportamiento genérico de la papelera y los controles en inglés del complemento Lightroom no cambian. Sin cambios en producción.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "lightroom retirar foto de galería",
    "ciclo de vida de galería Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "5e8e8691c62324c69e90d43e9ea089c006d7941282d7e58b22ce54c8c707c2af"
}
---
Retirar una foto de una colección publicada la desvincula primero de la galería del cliente. El ajuste **When a photo is removed:** del servicio de publicación determina si el archivo de dosya sigue en la carpeta de la galería o pasa a la papelera recuperable. Ninguna opción lo borra definitivamente.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" alt="Cuatro fases: abre la colección publicada, retira su foto, prueba la galería sin iniciar sesión y localiza el archivo conservado o enviado a la papelera." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro fases: abre la colección publicada, retira su foto, prueba la galería sin iniciar sesión y localiza el archivo conservado o enviado a la papelera. <a class="workflow-map-full" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre el módulo **Library** de Lightroom Classic y elige la colección publicada en **Publish Services → dosya.dev**.
2. Abre los ajustes de ese servicio y lee **When a photo is removed:** antes de cambiar la colección. **Hide it from the gallery (keep the file)** es el valor por defecto; **Hide it and move the file to dosya trash** añade una solicitud de envío a la papelera.
3. Elige la foto publicada y retírala de esta colección. Lightroom deja la retirada pendiente de publicación.
4. Elige **Publish** en la colección. Si retirar el elemento falla con un error distinto de no encontrado, el complemento mantiene la retirada pendiente en vez de indicar éxito.
5. Abre el enlace de la galería sin iniciar sesión y confirma que falta la foto. El servidor también borra las selecciones de ese elemento al desvincularlo.
6. Revisa **Archivos** o **Eliminado** de dosya según el ajuste guardado. Si falla el envío a la papelera, la foto puede seguir oculta al cliente y se avisa de que su archivo quedó en la carpeta de la galería.

La solicitud de retirada de la galería acepta hasta 1.000 ID de archivo a la vez. El complemento confirma cada retirada correcta de Lightroom antes de intentar los envíos opcionales a la papelera. Así, si falla uno, la próxima publicación no vuelve a registrar la foto.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referencia de «Retira una foto de una galería de Lightroom»: tarjeta de integración Lightroom Classic con ilustración del diafragma de una cámara." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Retira una foto de una galería de Lightroom»: tarjeta de integración Lightroom Classic con ilustración del diafragma de una cámara. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La foto elegida desaparece de la galería pública. Con la opción por defecto, su archivo de dosya sigue activo en la carpeta de la galería. Con la otra, pasa a la papelera recuperable salvo que el complemento indique que falló el traslado. No hay eliminación definitiva en este proceso.

Si el complemento indica **photos were removed from the gallery but their files could not be moved to the dosya trash**, no publiques una y otra vez. Confirma que el cliente ya no ve la foto y resuelve el error indicado de permiso, bloqueo, almacenamiento o conexión antes de mover el archivo aparte.

## Guías relacionadas

- [Publica una galería](/integrations/lightroom-publish-gallery)
- [Edita las opciones de una galería](/integrations/lightroom-edit-gallery-options)
