---
{
  "articleId": "hc-lightroom-gallery-password",
  "locale": "es",
  "revision": 1,
  "title": "Protege una galería Lightroom con contraseña",
  "summary": "Pon una contraseña de al menos ocho caracteres sin espacios exteriores en una galería Lightroom. Comprueba su aplicación inmediata y las exigencias del espacio de trabajo.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-password",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "contraseña de galería Lightroom",
    "opciones de galería Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "61a5e5e8148d314dfcf8054131be8161da2e5d6619c227e79c2a11df22e0d832"
}
---
La contraseña de la galería protege el enlace del cliente existente. Lightroom quita los espacios en blanco iniciales y finales antes de comparar las dos entradas y comprobar la longitud mínima. Tras quitarlos, la contraseña guardada debe tener al menos ocho caracteres.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" alt="Cuatro pasos para proteger una galería Lightroom con contraseña: abre Edit Gallery de la colección y busca los controles de contraseña. Corrige entradas cortas o distintas. Usa ocho caracteres sin espacios exteriores. Prueba en un navegador privado sin sesión en caché. Comparte la contraseña por separado y comprueba su retirada en una sesión nueva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Abre Edit Gallery de la colección y busca los controles de contraseña» y termina en «Comparte la contraseña por separado y comprueba su retirada en una sesión nueva». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Haz clic derecho en la colección publicada de dosya deseada, elige **Edit Gallery** y busca la fila **Password** en **dosya gallery**.
2. Elige **Set password...**. Escribe el mismo valor en **Password:** y **Confirm:**. Usa al menos ocho caracteres sin contar los espacios iniciales ni finales.
3. Corrige `The password needs at least 8 characters.` o `The two passwords do not match.` antes de volver al diálogo de la colección.
4. Confirma que el estado indica `Password set. Applied right away when you save (or on the first publish).` y guarda los cambios en **Edit Gallery**.
5. Abre la galería en un navegador privado e introduce la contraseña sin espacios exteriores. Una sesión ya autenticada puede ocultar la petición. La prueba decisiva es una sesión limpia.
6. Comparte la contraseña por otro canal. Para quitarla después, elige **Remove password**, guarda y comprueba el estado y una nueva sesión privada.

**Gestión del secreto.** El texto sin cifrar pendiente está en el almacén de contraseñas de Lightroom. Los ajustes de la colección guardan una referencia no secreta y un número de serie. Cuando dosya acepta el cambio, el complemento marca esa serie como aplicada y borra el valor pendiente.

**Política del espacio de trabajo.** Si el espacio exige contraseñas en los enlaces, rechaza quitarlas con `This workspace requires a password on all share links`. Si no se puede actualizar, aparece `Gallery settings were not updated: ...`. La protección anterior sigue vigente.

## Resultado esperado

Una sesión privada nueva no puede abrir la galería sin la contraseña aceptada. Al introducirla correctamente, se abre el mismo enlace. Tras aplicarla, Lightroom ya no guarda un valor pendiente.

## Guías relacionadas

- [Publica una galería Lightroom](/integrations/lightroom-publish-gallery)
- [Protege un enlace para compartir con contraseña](/sharing/password-link)
