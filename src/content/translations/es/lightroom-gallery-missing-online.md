---
{
  "articleId": "hc-lightroom-gallery-missing-online",
  "locale": "es",
  "revision": 1,
  "title": "Repara una galería de Lightroom que no aparece en línea",
  "summary": "Diagnostica una URL de galería de Lightroom que no se abre. Distingue entre la ausencia de datos y un enlace para compartir inactivo. Publica una vez para reparar la vinculación.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-missing-online",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "galería de Lightroom ausente en línea",
    "problemas de conexión y publicación Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "608b486ee3d4398ae5271b20990c062b8c41b52b4cd8316ca93bfbb354b271ba"
}
---
Lightroom guarda un ID de galería remota y una URL pública. Publicar puede recuperar un registro de galería ausente o sustituir un enlace para compartir ausente, revocado o caducado. Cada caso muestra la dirección actual de forma distinta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" alt="Cuatro pasos para reparar una galería de Lightroom ausente: anota el error al abrirla, distingue entre datos de galería ausentes y un enlace inactivo, publica una vez y copia o abre el enlace actual para probarlo en privado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema distingue entre recrear una galería ausente y renovar un enlace inactivo. Después recupera la dirección actual con <strong>Copy gallery link</strong> u <strong>Open dosya gallery</strong>. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige la colección publicada de dosya y **Library > Plug-in Extras > Open dosya gallery**. Si Lightroom pide publicar antes, la colección no tiene una URL remota guardada.
2. Ejecuta **Check connection** en **File > Plug-in Manager > dosya.dev**. Vuelve a conectar si indica `dosya connection expired or was revoked. Reconnect in File > Plug-in Manager.`
3. Inspecciona la galería o su carpeta en dosya. Distingue si falta el registro de galería o solo su enlace está revocado, caducado o ausente.
4. Vuelve a Lightroom y pulsa **Publish** una vez. Si no se encuentra el ID de galería remota, el complemento crea o recupera una galería con su referencia de origen estable y candidatos de carpeta que evitan conflictos de nombre. Guarda el ID y la URL devueltos en Lightroom.
5. Actúa según lo que haya ocurrido. Para una galería existente con enlace ausente, revocado o caducado, lee `The gallery's old link was revoked or had expired, so it has a new link: <url>`. Si faltaba el registro de galería, no esperes ese aviso de enlace nuevo. Tras publicar, usa **Library > Plug-in Extras > Copy gallery link** u **Open dosya gallery** para recuperar la dirección guardada.
6. Abre el enlace actual en privado. Verifica elementos y ajustes de acceso. Actualiza los mensajes a clientes o las ubicaciones guardadas que aún usen una URL anterior.

**Qué puede reparar la publicación.** Un archivo de la nube ausente o movido se sube de nuevo a la carpeta de galería. Las fotos que no pudieron registrarse se marcan para publicar de nuevo. Si se rechazan ajustes de galería, se informa aparte. No prueba que la subida haya fallado.

**No te guíes por los nombres.** La referencia de origen vincula colección y galería. No se adopta automáticamente una carpeta del mismo nombre de otro catálogo. Un conflicto puede generar una carpeta con sufijo.

## Resultado esperado

La colección vuelve a vincularse a una galería activa. Un enlace inactivo genera el aviso de enlace nuevo. Una galería recreada o recuperada ofrece su dirección guardada con **Copy gallery link** u **Open dosya gallery**. La prueba en navegador privado se supera antes de enviarla a clientes.

## Guías relacionadas

- [Conecta Lightroom](/integrations/lightroom-connect-catalog)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
