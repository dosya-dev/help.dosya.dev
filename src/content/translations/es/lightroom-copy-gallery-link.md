---
{
  "articleId": "hc-lightroom-copy-gallery-link",
  "locale": "es",
  "revision": 1,
  "title": "Copia y comparte el enlace de una galería de Lightroom",
  "summary": "Copia la URL remota de una colección publicada, usa la alternativa al portapapeles de Lightroom si hace falta y verifica la galería exacta antes de compartirla.",
  "category": "integrations",
  "articleSlug": "lightroom-copy-gallery-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión frente a apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua y apps/lightroom/dosya.lrdevplugin/Info.lua el 14/10/2026. No se consultó el comportamiento de producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "copiar enlace de galería de Lightroom",
    "selecciones del cliente en Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "344ae3d92359902a001755c6014716f6906350c9feef9d76f9a4ea7e84d5ef17"
}
---
**Copy gallery link** lee la URL remota guardada en la colección publicada activa de dosya. No crea un enlace. La colección debe haber completado su primera publicación y debes tener seleccionada la correcta en el panel Publish Services.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" alt="Cuatro pasos en Lightroom: elige una colección publicada de dosya, no una normal. Lee Gallery link copied y confirma la URL HTTPS mostrada. Pruébala en un navegador privado y verifica la galería prevista. Envía la dirección verificada y sustitúyela si se avisa de un enlace nuevo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Elige una colección publicada de dosya, no una normal» y termina con «Envía la dirección verificada y sustitúyela si se avisa de un enlace nuevo». <a class="workflow-map-full" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Publish Services, selecciona la colección publicada de dosya que quieras compartir. No se acepta una colección normal ni una publicada de otro complemento.
2. Elige **Library → Plug-in Extras → Copy gallery link**. Si no tiene URL remota, Lightroom muestra `Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.`
3. En macOS o Windows, espera **Gallery link copied** y la URL. El comando solo copia URL HTTPS claramente seguras mediante el portapapeles de la plataforma.
4. Si la copia falla o no está disponible, Lightroom abre **Gallery link** con un campo de URL seleccionable. Selecciónalo y cópialo a mano.
5. Pega la URL en un navegador privado antes de enviarla. Confirma que título, portada, fotos, petición de contraseña, caducidad, favoritos y descargas son los del cliente previsto.
6. Envía la URL verificada por el canal que elijas. Si una publicación posterior avisa de que se revocó o caducó el enlace y muestra otra URL, actualiza el mensaje o plantilla guardados.

**Se mantiene el control de acceso.** Copiar no evita la contraseña, las reglas de destinatarios, el modo de solo lectura ni la caducidad. El destinatario recibe la misma ruta pública de galería que usa **Open dosya gallery**.

**Portapapeles.** Tras validar la URL, el complemento usa `pbcopy` en macOS y `clip` en Windows. En otros entornos ofrece el campo seleccionable, sin mostrar un aviso de éxito falso.

## Resultado esperado

La URL HTTPS copiada o seleccionada a mano abre la galería activa elegida con sus ajustes de acceso actuales. El mensaje compartido contiene esa misma dirección verificada.

## Guías relacionadas

- [Activa los favoritos del cliente](/integrations/lightroom-enable-client-favourites)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
