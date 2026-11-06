---
{
  "articleId": "hc-mobile-oauth-signin",
  "locale": "es",
  "revision": 1,
  "title": "Inicia sesión en el móvil con Google, Apple o GitHub",
  "summary": "Inicia sesión en el móvil con Google, GitHub o Apple, completa las comprobaciones del proveedor y de verificación en dos pasos y resuelve retornos cancelados o rechazados.",
  "category": "account",
  "articleSlug": "mobile-oauth-signin",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local el 14/10/2026: apps/mobile/app/(auth)/login.tsx, apps/mobile/src/ui/AuthProviders.tsx, apps/mobile/src/ui/OAuthButton.tsx, apps/mobile/src/auth/oauth.ts, apps/mobile/src/auth/authStore.ts y rutas y pruebas de autenticación móvil. No se contactó con proveedores de identidad ni sesiones de producción.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "inicio de sesión OAuth en el móvil",
    "seguridad de la cuenta en el móvil",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "eeacbb1a990c2a8f8eec104755559e28e0b136447d3fce396669f18371fc5d94"
}
---
La app móvil ofrece **Continuar con Google**, **Continuar con GitHub** e **Iniciar sesión con Apple** en las pantallas de inicio de sesión y registro. iOS usa el panel nativo de Apple; Android, un flujo de navegador protegido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" alt="Inicio de sesión OAuth móvil: proveedor, validación del retorno PKCE, verificación en dos pasos opcional y comprobación de la cuenta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inicia cada intento con un proveedor desde dosya para que se puedan verificar su nonce y retorno de un solo uso. <a class="workflow-map-full" href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-oauth-signin-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Hola de nuevo**, comprueba la marca opcional **Último uso** y elige el proveedor vinculado a la cuenta de dosya prevista.
2. Para Google, GitHub o Apple en Android, completa la página del proveedor en la sesión de autenticación del sistema. Para Apple en iOS, aprueba el panel nativo.
3. Vuelve mediante el enlace `dosya://auth/callback`. La app compara el nonce del retorno con el del flujo pendiente e intercambia el código de un solo uso mediante PKCE.
4. Si dosya pide verificación en dos pasos, introduce el código de la aplicación de autenticación o del correo, o elige usar un código de recuperación. OAuth no evita este requisito de la cuenta.
5. Cuando se abra Archivos, comprueba el correo de la tarjeta de cuenta de **Ajustes** y revisa **Mis espacios de trabajo**.

Cerrar el navegador o cancelar el panel nativo de Apple vuelve sin error y no crea una sesión. Apple puede facilitar el nombre solo en la primera autorización. La app no muestra las credenciales del proveedor ni el verificador PKCE.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Vista de identidad del perfil de dosya para confirmar la cuenta devuelta por un proveedor OAuth móvil." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compara el correo autenticado con la identidad del proveedor antes de acceder a espacios de trabajo. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Al iniciar sesión, se guarda un par de tokens de acceso y renovación para el móvil en almacenamiento seguro. Las sesiones de renovación pueden durar hasta el máximo fijado por el servidor. Cerrar sesión revoca este dispositivo en la medida de lo posible. Al sustituir la identidad por otra cuenta, dosya vacía la caché de respuestas de inmediato y elimina los datos locales de esa cuenta.

## Resultado esperado

El proveedor vuelve a dosya, se completa la verificación en dos pasos exigida y la tarjeta de Ajustes muestra la cuenta prevista. Autenticarse no cambia archivos de los espacios de trabajo.

## Resolución de problemas

**No se abre el navegador.** La app muestra **No se abrió la página de inicio de sesión.** Comprueba el navegador predeterminado, la conexión y las restricciones de contenido. Reinténtalo.

**Se interrumpió el retorno.** Reinténtalo si aparece **Se interrumpió el inicio de sesión. Inténtalo de nuevo.** El código del proveedor es de un solo uso. Tras un intercambio aceptado, se ignoran las entregas duplicadas del navegador Android y del enlace directo.

**La app rechaza el enlace.** **El enlace de inicio de sesión no procede de esta aplicación. Inténtalo de nuevo.** significa que falta el nonce guardado o es distinto. Inicia un nuevo flujo con el proveedor desde dosya en lugar de reabrir una URL de retorno antigua.

**Apple no puede completar el proceso.** Si falta un token, aparece **No se pudo iniciar sesión con Apple. Reinténtalo.**; si falla la disponibilidad nativa, **No se puede iniciar sesión con Apple en este dispositivo.**

## Guías relacionadas

- [Sigue el procedimiento completo de inicio de sesión móvil](/account/mobile-sign-in)
- [Revisa las sesiones activas](/account/sessions)
