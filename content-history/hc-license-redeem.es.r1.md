---
{
  "articleId": "hc-license-redeem",
  "locale": "es",
  "revision": 1,
  "title": "Canjea una licencia o cupón de almacenamiento",
  "summary": "Canjea con seguridad una licencia de Gumroad o un cupón de dosya. Confirma el paquete y su duración, y comprueba su aportación al registro de almacenamiento de la cuenta.",
  "category": "account",
  "articleSlug": "redeem-license",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/pages/redeem.tsx, apps/api/src/pages/api/licenses/redemption-intents.ts, apps/api/src/pages/api/licenses/redemption-claims/[claim].ts y apps/api/src/pages/api/licenses/redemption-claims/[claim]/activate.ts el 14/10/2026. No se intentó canjear en producción.",
  "related": [
    "hc-license-manage",
    "hc-checkout-verify",
    "hc-storage-usage",
    "hc-contact-support"
  ],
  "keywords": [
    "canjear licencia",
    "licencia Gumroad",
    "código de cupón",
    "paquete de almacenamiento",
    "canjear código",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d60b77eae70f48d9c7414a801c7fea75b4a5540917693df4bda5f2a4e1b34ea"
}
---
La página acepta **Licencia de Gumroad** o **Código de cupón**. Sustituye el secreto por una autorización de canje opaca de un solo uso. Solo conserva esa autorización durante el inicio de sesión.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/redeem-license-workflow-map-2026-10-14.webp" alt="Canje: Licencia de Gumroad o Código de cupón, autorización protegida, confirmación de cuenta y Almacenamiento activo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Introduce el secreto una vez, continúa con la autorización opaca, activa el paquete revisado y comprueba Almacenamiento activo en la cuenta prevista. <a class="workflow-map-full" href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-light-href="/screenshots/redeem-license-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/redeem-license-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre `/redeem`, elige el origen e introduce el código. Gumroad admite 128 caracteres; los cupones, 64. Ambos rechazan caracteres de control. Los cupones siguen `DOSYA-…`.
2. Continúa por **Protegiendo tu código de licencia**. Se indica que el código se sustituye por una autorización de canje y no se guarda en el navegador.
3. Inicia sesión o crea la cuenta de dosya prevista y verifica su correo. Si el correo no está verificado, aparece **Verify your dosya.dev email before redeeming a license.**
4. Revisa el nombre del paquete, la capacidad, el proveedor, el intervalo o la fecha de fin y el total acumulado actual. Confirma una sola vez.
5. Comprueba **Almacenamiento activo**, abre Facturación → **Paquetes canjeados** y contrasta su aportación con **Límite total**.

La autorización opaca dura 15 minutos. Cinco cupones desconocidos activan un bloqueo de 15 minutos. La creación de autorizaciones se limita a 10 intentos por IP y hora. Si falla el proveedor, **We could not verify this license right now. Please try again.** conserva la autorización para reintentar. La API permite reintentar tras un conflicto temporal de reserva o **This redemption is already in progress. Please try again shortly.** Si está reservada a otra cuenta o el código está usado, caducado, no es válido o no está disponible, necesitas la cuenta propietaria u otra autorización válida.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Registro de almacenamiento: aportación del paquete canjeado y efecto en Límite total en negrita." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Contrasta Añade con el registro para no confundir un canje duplicado o desactualizado con capacidad nueva. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El paquete añade sus bytes una vez. El código original no queda en el estado de continuación del navegador y Facturación registra la vigencia de la concesión.

Si aparece **This coupon code was already used** o **Este enlace de canje ha caducado**, consigue un código nuevo válido. Usa **Canjear otro** solo para otro paquete.

## Guías relacionadas

- [Gestiona los paquetes canjeados](/account/manage-license-storage)
- [Verifica el almacenamiento tras ampliar el plan](/account/plan-verify-storage-upgrade)
