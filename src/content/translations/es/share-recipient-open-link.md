---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "es",
  "revision": 2,
  "title": "Abre un enlace de dosya por primera vez",
  "summary": "Abre la URL completa de dosya.dev, distingue la verificación del destinatario y la contraseña de los errores definitivos y comprueba el elemento antes de usarlo.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código vigente el 2026-10-14; no se verificó despliegue en producción. Código: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts y apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "abrir enlace como destinatario",
    "acceso al enlace como destinatario",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2817ad5e397f637114a492d796b7c2c0f01f47f78272fa46a49bf3da68a1e1e5"
}
---
Un enlace público de dosya usa `/s/<token>` y no exige cuenta. Trata la URL completa como confidencial y actúa según el control o el estado definitivo que muestre la página.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Cuatro pasos: comprobar que la URL está completa, pasar la verificación del correo y la contraseña, por ese orden, y revisar el elemento antes de usarlo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre sin cuenta la URL exacta (da acceso a quien la tenga), supera solo los controles que aparezcan y comprueba el elemento antes de previsualizarlo o descargarlo. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Comprueba que la dirección usa la ruta `dosya.dev/s/` esperada e incluye el token largo completo. Los enlaces partidos entre líneas de correo suelen dar **Invalid share link** o **Link unavailable**.
2. Abre la URL en un navegador actual. No necesitas cuenta de dosya; la página se excluye a propósito de la indexación de los buscadores.
3. Si la página dice **This file was shared privately**, introduce el correo al que se envió la invitación y escribe el código de verificación. Si el enlace está restringido y además tiene contraseña, primero aparece la verificación del correo.
4. Si la página pide **Contraseña**, pídesela a quien te la envió por el canal aparte que acordasteis y elige **Desbloquear**. El modo de bloqueo completo oculta el nombre del archivo, el tamaño, los recuentos y el remitente hasta que lo superes.
5. Si ves **Enlace caducado**, **Enlace revocado**, **Archivo eliminado** o **Region restricted**, deja de reintentar y envía ese título exacto al propietario; solo él puede facilitarte otro enlace o contenido utilizable.
6. Tras acceder, verifica el nombre, el tamaño, el tipo, la caducidad y la línea del remitente en la barra superior antes de previsualizar o descargar. Usa **Copiar enlace** solo si quien lo envió permite reenviarlo.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Página de destinatario que exige contraseña o verificación antes de mostrar detalles protegidos." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Usa el control que se muestra para el enlace actual; si están activados los dos controles, el acceso restringido se verifica antes que la contraseña. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El navegador muestra el contenido previsto con los controles vigentes o presenta un estado definitivo concreto para que el remitente sepa qué cambiar.

**Un error genérico Something went wrong con Could not load the shared file. Try refreshing the page. indica fallo de red o servicio.**
**Quien posea la URL puede abrir un enlace público.**

Si tienes una cuenta de dosya, puedes quedarte con tu propia copia del archivo compartido. Consulta [Guarda un archivo compartido en tu propio dosya](/sharing/share-recipient-save-to-dosya).

## Guías relacionadas

- [Abre un enlace no disponible](/sharing/unavailable-link)
- [Usa verificación de destinatario](/sharing/share-recipient-verification)
