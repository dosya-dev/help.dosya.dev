---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "es",
  "revision": 1,
  "title": "Abre un enlace de dosya por primera vez",
  "summary": "Abre la URL completa de dosya.dev, distingue controles de destinatario y contraseña de errores definitivos y confirma el elemento revelado antes de actuar.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código vigente el 2026-10-14; no se verificó despliegue en producción. Código: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts y apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "abrir enlace como destinatario",
    "acceso de destinatario de enlace",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4f656d098689b905f091ac8259ca4e3074f50aab24d89d2de51ad494af85dcf"
}
---
Un enlace público de dosya usa `/s/<token>` y no exige cuenta. Trata la URL completa como confidencial y sigue el control o estado definitivo que muestre la página.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Cuatro pasos: validar URL completa, superar correo y contraseña en orden y comprobar el elemento antes de usarlo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre la URL exacta que da acceso a quien la posea, sin cuenta. Supera solo los controles mostrados y verifica lo revelado antes de previsualizar o descargar. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Comprueba que la ruta `dosya.dev/s/` y el token largo estén completos. Los enlaces partidos entre líneas de correo suelen dar **Invalid share link** o **Link unavailable**.
2. Abre el enlace en un navegador actual. No necesitas cuenta de dosya; la página se excluye de buscadores a propósito.
3. Si dice **This file was shared privately**, introduce el correo invitado y verifica su código. Si también tiene contraseña, primero aparece verificación de correo.
4. Si pide **Password**, obtén la contraseña del remitente por el canal separado acordado y pulsa **Unlock**. El bloqueo completo oculta nombre, tamaño, recuentos y remitente hasta superar el control.
5. Ante **Link expired**, **Link revoked**, **File deleted** o **Region restricted**, no sigas reintentando. Envía el título exacto al propietario: solo él puede facilitar otro enlace utilizable o contenido.
6. Tras acceder, verifica nombre, tamaño, tipo, caducidad y remitente en la barra superior antes de previsualizar o descargar. Usa **Copy link** solo si permite reenviar.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Página de destinatario que exige contraseña o verificación antes de mostrar detalles protegidos." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Usa el control mostrado. Si hay ambos, el acceso restringido se verifica antes de la contraseña. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El navegador revela el contenido previsto con los controles actuales o muestra un estado definitivo concreto para que el remitente sepa qué cambiar.

**Un error genérico Something went wrong con Could not load the shared file. Try refreshing the page. indica fallo de red o servicio.**
**Quien posea la URL puede abrir un enlace público.**

## Guías relacionadas

- [Abre un enlace no disponible](/sharing/unavailable-link)
- [Usa verificación de destinatario](/sharing/share-recipient-verification)
