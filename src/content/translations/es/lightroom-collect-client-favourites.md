---
{
  "articleId": "hc-lightroom-collect-client-favourites",
  "locale": "es",
  "revision": 1,
  "title": "Recoge los favoritos de clientes en una galería de Lightroom",
  "summary": "Guía al cliente para identificarse en la galería, marcar favoritos, añadir notas y enviar su selección. Confirma que Lightroom recupere las fotos elegidas y su estado.",
  "category": "integrations",
  "articleSlug": "lightroom-collect-client-favourites",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/api/src/pages/api/galleries/[id]/selections.ts, apps/api/src/pages/api/share/[token]/gallery/clients.ts, apps/api/src/pages/api/share/[token]/gallery/selections.ts, apps/api/src/pages/api/share/[token]/gallery/submit.ts, apps/api/src/lib/galleries/limits.ts, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua y apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "recoger favoritos de clientes en Lightroom",
    "Selecciones de clientes en Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c74cd0874b3dd2992f680c5f73a60f23ee7e5314f8c20075e00568bb1b7cd6f1"
}
---
Una galería de dosya guarda favoritos por cliente identificado si está activo **Let clients pick favourites**. Usa una identidad de prueba que puedas reconocer después. Lightroom importa los nombres, la selección actual, el estado de envío y las notas, sin cambiar las fotos originales del catálogo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" alt="Cuatro pasos para recoger favoritos en una galería de Lightroom: Abre la galería publicada en privado y sigue el acceso del destinatario. Marca un conjunto conocido de fotos y añade una nota breve si se ofrece. Sincroniza las selecciones de dosya con la colección publicada correspondiente. Abre la colección de cada cliente y compárala con los favoritos de prueba." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza con «Abre la galería publicada en privado y sigue el acceso del destinatario.» y acaba con «Abre la colección de cada cliente y compárala con los favoritos de prueba.». <a class="workflow-map-full" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Publica una galería con **Let clients pick favourites** activo. Abre su enlace de cliente sin la sesión iniciada o en un navegador privado para seguir el acceso del destinatario.
2. Introduce un nombre de cliente distintivo y los datos de identidad que se pidan. Si el enlace tiene contraseña o control de destinatario, completa ese paso antes de elegir fotos.
3. Marca como favoritos un pequeño conjunto de fotos conocidas. Añade una nota breve si se ofrece. Lightroom muestra las notas recuperadas, hasta 500 unidades UTF-16 más puntos suspensivos si se recortan.
4. Usa el control de envío cuando la selección sea definitiva. Las enviadas pasan a `submitted`. Las no enviadas siguen `in progress` y también se pueden recuperar.
5. Vuelve a Lightroom Classic, elige la colección publicada de dosya correspondiente y usa **Library → Plug-in Extras → Sync client selections from dosya**.
6. Lee el comprobante **Client selections synced**, abre la colección del cliente bajo **dosya client selections** y compara sus fotos con los favoritos exactos de prueba.

**Límite de visitantes.** Una galería admite hasta 200 clientes identificados por nombre que hagan selecciones. El siguiente registro recibe `This gallery has reached its limit of people picking favourites. Ask the photographer for help.` dosya no permite borrar un cliente de una galería. Publica otra si deben registrarse más identidades cuando la actual llegue a 200.

**Qué recibe el cliente.** Conserva la experiencia de galería y sus reglas de acceso. Sincronizar no le avisa ni bloquea sus elecciones. Si el cliente cambia la selección, las fotos de su colección se sustituyen en la siguiente sincronización.

**Límite ante fallos.** Si no puede leer una galería, el comprobante indica cuántas fallaron y el primer error del servidor. Un error de autenticación o conexión que detiene el lote impide escribir en el catálogo. Resuélvelo antes de dar Lightroom por actualizado.

## Resultado esperado

La identidad de prueba aparece en el comprobante de sincronización, su colección de Lightroom contiene las fotos elegidas y los metadatos distinguen una selección enviada de otra aún en curso.

## Guías relacionadas

- [Activa los favoritos de clientes](/integrations/lightroom-enable-client-favourites)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
