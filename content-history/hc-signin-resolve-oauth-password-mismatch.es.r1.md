---
{
  "articleId": "hc-signin-resolve-oauth-password-mismatch",
  "locale": "es",
  "revision": 1,
  "title": "Resolver una discrepancia de identidad entre OAuth y contraseña",
  "summary": "Resuelve la confusión al iniciar sesión en dosya con Google, GitHub, Apple o contraseña: identifica el método original de la cuenta y añade una contraseña.",
  "category": "account",
  "articleSlug": "signin-resolve-oauth-password-mismatch",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente en el código de apps/web/src/pages/login.tsx, apps/web/src/pages/profile/password.tsx, apps/api/src/lib/oauth-accounts.ts y apps/api/src/pages/api/me/password.ts. No se intentó iniciar sesión en producción. Se comprobó una corrección puntual el 23/10/2026 en apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts y src/pages/contact.astro. Se precisaron la propagación en caché y la conservación de credenciales vinculadas al solicitante cuando procede, se ajustaron la revocación web y el contacto sin sesión y se distinguió la ventana TOTP de tres intervalos de la tolerancia al desfase del reloj. La fecha de revisión completa y las capturas conservan su alcance original. No se actuó sobre cuentas en producción.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "resolver discrepancia entre OAuth y contraseña al iniciar sesión",
    "detalles de recuperación del acceso a la cuenta",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "08979a56397571c48c4b666cd710887973a0c6ea2d9ac0a8a471a620f75aff31"
}
---
Una cuenta creada con Google, GitHub o Apple no tiene inicialmente una contraseña de dosya utilizable. Introducir una supuesta contraseña del proveedor devuelve **Invalid email or password**, igual que cualquier inicio de sesión con contraseña fallido.

<figure class="help-screenshot"><a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp"><img src="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp" alt="Mapa de inicio OAuth con Google, GitHub o Apple, estado de contraseña sin configurar y opción de establecerla." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Primero se vuelve al proveedor vinculado. Después, si quieres, puedes añadir una contraseña de dosya en **Contraseña y 2FA**. <a href="/screenshots/signin-resolve-oauth-password-mismatch-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En **Iniciar sesión**, usa el proveedor que elegiste originalmente: **Continuar con Google**, **Continuar con GitHub** o **Continuar con Apple**. La etiqueta **Último uso** solo refleja la opción guardada en este navegador, no un historial de cuenta confirmado por el servidor.
2. Si el proveedor devuelve un error, sigue el aviso exacto. Si falta el correo, facilita una dirección verificada y pública del proveedor a la que tengas acceso. Si cancelaste el proceso, el aviso indicará que se canceló el inicio de sesión. Para otros fallos, se ofrece otro método.
3. Tras iniciar sesión con el proveedor, abre **Perfil → Contraseña y 2FA**. Una cuenta que solo usa OAuth muestra **Contraseña — Sin configurar** y **Establecer una contraseña**.
4. Establece una contraseña de al menos 8 caracteres. No se pide la actual porque no existe. La confirmación dice **Contraseña establecida — Ahora también puedes iniciar sesión con tu correo y contraseña.**
5. En visitas posteriores, la identidad del proveedor vinculado o el correo y la contraseña nueva permiten acceder a la misma cuenta de dosya.
6. Si cambia el correo del proveedor, el identificador de sujeto del proveedor es estable y sigue vinculado a la cuenta existente. En la primera vinculación, una coincidencia de correo canónico puede asociar el proveedor a un usuario de dosya existente.
7. Contacta con soporte antes de crear otra cuenta si el proveedor devuelve otra identidad o una dirección de retransmisión inaccesible.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Recuperación de acceso de dosya con campo de correo para volver a la cuenta deseada sin crear un duplicado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa la recuperación de cuenta o el proveedor original si una dirección de retransmisión inaccesible u otra identidad del proveedor impiden iniciar sesión. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Establecer una contraseña cambia la seguridad: el solicitante y sus credenciales vinculadas directamente en el mismo dispositivo conservan la sesión; las demás credenciales de navegadores y móviles se revocan y comienza la invalidación de la caché. Otro entorno aislado de ejecución o una caché perimetral pueden conservar brevemente la autorización. Tras propagarse la invalidación, comprueba que se rechaza una solicitud autenticada nueva desde otro dispositivo que controles. La contraseña del proveedor no cambia.

## Resultado esperado

Con el proveedor original, inicias sesión en la cuenta de dosya deseada y **Establecer una contraseña** añade otro método válido si lo quieres. La pertenencia a espacios de trabajo y los archivos permanecen en la cuenta identificada, sin pasar de una identidad a otra.

## Guías relacionadas

- [Restablecer la contraseña](/account/reset-password)
- [Entender los métodos de inicio de sesión](/account/identity-and-sign-in)