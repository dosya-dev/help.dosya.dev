---
{
  "articleId": "hc-lightroom-gallery-expiry",
  "locale": "es",
  "revision": 1,
  "title": "Pon caducidad al enlace de una galería Lightroom",
  "summary": "Fija de cero a 365 días para la caducidad del enlace de una galería Lightroom. Ten en cuenta los topes del espacio de trabajo y verifica la fecha efectiva del servidor tras guardar.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-expiry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/settings.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "caducidad de galería Lightroom",
    "opciones de galería Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "70a5102f6c214d8c2fbe38e18575ab3d83ed67bc80d2610d05e1268618e9a70c"
}
---
**Link expires after** admite un entero entre 0 y 365. Cero solicita un enlace que no caduque, pero el tope del espacio de trabajo o del plan puede sustituirlo por una fecha de caducidad fijada por el servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" alt="Cuatro pasos para poner caducidad al enlace de una galería Lightroom: abre Edit Gallery de la colección y anota la URL actual antes de cambiarla. Guarda el valor elegido. Actualiza solo si cambió el ajuste. Si la política acorta la fecha, anótala como plazo real. Comprueba la caducidad efectiva en dosya y sustituye la URL si se creó otro enlace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Abre Edit Gallery de la colección y anota la URL actual antes de cambiarla» y termina en «Comprueba la caducidad efectiva en dosya y sustituye la URL si se creó otro enlace». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Edit Gallery** de la colección de dosya deseada y anota el enlace actual antes de cambiar su caducidad.
2. Introduce un entero de 1 a 365 para ese número de días, o 0 para solicitar **never**. Lightroom limita el valor de la colección a ese intervalo.
3. Guarda el diálogo. Si la galería ya existe, el complemento envía el nuevo número relativo de días solo si difiere del último ajuste aplicado.
4. Lee los avisos: `dosya set the link to expire on YYYY-MM-DD instead of never (your plan's limit).` significa que el servidor sustituyó la solicitud de cero días.
5. Si se acorta una solicitud de duración finita, anota la fecha `YYYY-MM-DD` indicada en `sooner than the N days asked for (your plan's limit)` como plazo efectivo.
6. Abre o inspecciona el enlace en dosya y verifica esa fecha efectiva. Tras caducar, la URL anterior dejará de funcionar. Una publicación posterior puede crear otro enlace e indicarlo.

**Cuándo empieza el plazo.** El servidor calcula la caducidad relativa desde que acepta el cambio. Guardar el mismo número ya aplicado no prolonga el enlace con cada modificación ajena a este ajuste.

**Un enlace nuevo cambia la dirección.** Si el enlace para compartir falta, está revocado o ha caducado, la publicación puede crear otro e indica `The gallery's old link was revoked or had expired, so it has a new link: <url>`. Actualiza los mensajes a los destinatarios.

## Resultado esperado

La galería indica la caducidad efectiva permitida por la política. El enlace actual funciona hasta ese plazo y los avisos de Lightroom permiten anotar cualquier fecha acortada por el servidor.

## Guías relacionadas

- [Publica una galería Lightroom](/integrations/lightroom-publish-gallery)
- [Protege un enlace para compartir con contraseña](/sharing/password-link)
