---
{
  "articleId": "hc-signin-check-session-after-reset",
  "locale": "es",
  "revision": 1,
  "title": "Revisar las sesiones tras restablecer la contraseña",
  "summary": "Confirma que funcionan la contraseña nueva y el segundo paso. Después, comprueba que el restablecimiento eliminó todas las sesiones anteriores de navegadores y móviles.",
  "category": "account",
  "articleSlug": "signin-check-session-after-reset",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron el formulario web actual de contraseña, la API de restablecimiento, la revocación de credenciales de navegadores y móviles, la comprobación de la verificación en dos pasos y la página Sesiones frente al código local y las pruebas pertinentes el 14/10/2026. Las capturas usan una cuenta aislada. Se comprobó una corrección puntual el 23/10/2026 en apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts y src/pages/contact.astro. Se precisaron la propagación en caché y la conservación de credenciales vinculadas al solicitante cuando procede, se ajustaron la revocación web y el contacto sin sesión y se distinguió la ventana TOTP de tres intervalos de la tolerancia al desfase del reloj. La fecha de revisión completa y las capturas conservan su alcance original. No se actuó sobre cuentas en producción.",
  "related": [
    "hc-password-reset",
    "hc-sessions",
    "hc-two-factor"
  ],
  "keywords": [
    "sesiones tras restablecer contraseña",
    "cerrar sesión en dispositivos tras cambiar contraseña",
    "proteger cuenta de dosya",
    "revocación de sesiones al restablecer contraseña",
    "recuperación de cuenta"
  ],
  "sourceRevision": 3,
  "sourceHash": "6f4ce5e23fc9334642eac3793f9a01d95863ada42339ecfb96c5e6473b79e305"
}
---
Al completarse el restablecimiento de contraseña de dosya, se revocan las credenciales anteriores de navegadores y móviles y comienza la invalidación de la caché. Otro entorno aislado de ejecución ya activo o una caché perimetral pueden conservar brevemente la autorización en caché. El navegador del restablecimiento recibe una sesión nueva si no hay un segundo paso configurado. Las cuentas con verificación en dos pasos deben completar primero esa comprobación.

## Antes de empezar

- Abre el último correo de restablecimiento y completa el proceso en un dispositivo de confianza.
- No envíes la URL, la contraseña nueva ni el código de verificación en dos pasos a otra persona.
- Conserva el acceso al correo de la cuenta y al segundo paso configurado, por aplicación de autenticación o correo.
- Si no pediste el restablecimiento, detente y protege el correo antes de seguir.

## Pasos: completar el restablecimiento y revisar la sesión

1. Abre el enlace de restablecimiento e introduce la contraseña nueva dos veces. Cumple todas las reglas del indicador de seguridad.
2. Selecciona **Restablecer contraseña** una vez. El enlace es de un solo uso: si lo reutilizas tras completar el proceso, indicará que ya se ha usado.
3. Si dosya abre la página de verificación en dos pasos, introduce el código esperado. La contraseña ya ha cambiado. El código controla la sesión nueva.
4. Si dosya indica que la contraseña ha cambiado pero no ha podido enviar el código, vuelve al inicio de sesión y usa la contraseña nueva para iniciar otra comprobación.
5. Tras recuperar el acceso, abre **Perfil → Sesiones**.
6. Confirma que aparece la sesión actual, creada después del restablecimiento, y que no aparecen los navegadores o móviles anteriores. El restablecimiento los revoca automáticamente.
7. Tras propagarse la invalidación de la caché, prueba una solicitud autenticada nueva desde otro dispositivo que aún controles. La credencial antigua debe rechazarse y debes tener que iniciar sesión de nuevo.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Contraseña nueva en dosya con campos de contraseña y confirmación." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Completa el restablecimiento en un dispositivo de confianza. Al enviarlo, se invalidan las credenciales anteriores de navegadores y móviles. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La contraseña nueva funciona, se completa la verificación en dos pasos si se pide y la página Sesiones solo contiene sesiones posteriores al restablecimiento. Tras propagarse la invalidación de la caché, una solicitud nueva con una credencial anterior de navegador o móvil debe exigir que vuelvas a iniciar sesión.

## Límites y detalles importantes

- El restablecimiento revoca las sesiones de navegador y las credenciales de renovación de los móviles, incluso de dispositivos que estaban sin conexión.
- Una cuenta con verificación en dos pasos no recibe una sesión completa hasta superar el segundo paso.
- Cambiar la contraseña no sustituye las claves de API ni las credenciales de integraciones de terceros. Revísalas aparte si pueden haberse expuesto.
- La sesión puede mostrar una etiqueta aproximada de dispositivo o ubicación. Usa la hora y tu propia actividad como contexto.

## Solución de problemas

**La contraseña nueva funciona, pero dosya pide un código.** Es normal si tienes verificación en dos pasos. Completa la comprobación con el método configurado.

**Un dispositivo antiguo sigue mostrando contenido en caché.** Tras propagarse la invalidación de la caché, actualízalo y prueba una acción autenticada nueva. La credencial revocada debe rechazarse aunque siga visible una pantalla antigua.

**Aparece una sesión nueva que no reconoces.** Revócala de inmediato, protege el correo y el método de verificación en dos pasos y contacta con soporte en privado con horas y etiquetas de dispositivos sin datos secretos.

## Guías relacionadas

- [Restablecer la contraseña](/account/reset-password)
- [Revisar las sesiones activas](/account/sessions)
- [Usar la verificación en dos pasos](/account/two-factor)