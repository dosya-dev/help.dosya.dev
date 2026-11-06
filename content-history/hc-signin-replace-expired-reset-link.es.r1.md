---
{
  "articleId": "hc-signin-replace-expired-reset-link",
  "locale": "es",
  "revision": 1,
  "title": "Sustituir un enlace de restablecimiento de contraseña caducado",
  "summary": "Solicita otro enlace tras el tiempo de espera, descarta los mensajes anteriores y usa el último enlace de un solo uso antes de que caduque a los 30 minutos.",
  "category": "account",
  "articleSlug": "signin-replace-expired-reset-link",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron las páginas actuales de recuperación y restablecimiento de contraseña, la caducidad del token a los 30 minutos, el uso único, la invalidación de tokens antiguos, el tiempo de espera de 10 minutos entre reenvíos y la continuación de la verificación en dos pasos frente al código local y las pruebas pertinentes el 14/10/2026. La captura usa una cuenta aislada. Se comprobó una corrección puntual el 23/10/2026 en apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts y src/pages/contact.astro. Se precisaron la propagación en caché y la conservación de credenciales vinculadas al solicitante cuando procede, se ajustaron la revocación web y el contacto sin sesión y se distinguió la ventana TOTP de tres intervalos de la tolerancia al desfase del reloj. La fecha de revisión completa y las capturas conservan su alcance original. No se actuó sobre cuentas en producción.",
  "related": [
    "hc-password-reset",
    "hc-signin-find-missing-reset-email",
    "hc-two-factor"
  ],
  "keywords": [
    "enlace de restablecimiento de contraseña caducado",
    "solicitar nuevo correo de restablecimiento",
    "enlace de recuperación de dosya caducado",
    "restablecimiento de contraseña de un solo uso",
    "recuperación de cuenta"
  ],
  "sourceRevision": 3,
  "sourceHash": "f7fcaa62061d8f1bac11c6c52fc6cc777f3e12f42db7cd80823344153e6e131e"
}
---
Un enlace de restablecimiento de contraseña de dosya caduca a los 30 minutos de emitirse y funciona una sola vez. Un token nuevo también invalida los anteriores sin usar de la misma cuenta. Sustituye el enlace caducado en vez de abrir una y otra vez mensajes antiguos.

## Antes de empezar

- Confirma que el error procede de una página de restablecimiento de `dosya.dev`.
- Ten a mano el correo correcto y verificado de la cuenta.
- Cierra las pestañas antiguas de restablecimiento y no copies sus URL en chats, notas ni solicitudes de soporte.
- Espera 10 minutos desde la última solicitud antes de pedir otro mensaje.

## Pasos: solicitar y usar otro enlace

1. Desde el mensaje de enlace caducado, sigue **solicita uno nuevo** o abre directamente **Recuperar contraseña**.
2. Introduce el correo exacto de la cuenta y completa la comprobación de seguridad.
3. Selecciona **Enviar enlace de restablecimiento** una vez. Las solicitudes durante el tiempo de espera de 10 minutos por cuenta devuelven el mensaje de éxito habitual, pero no envían otro correo.
4. Busca el último mensaje con el asunto **Reset your dosya.dev password**. Compara las horas de entrega e ignora todos los mensajes de restablecimiento anteriores.
5. Abre el último enlace en un dispositivo de confianza. dosya lee el token en memoria y lo elimina de la barra de direcciones para reducir su exposición accidental.
6. Introduce y confirma una contraseña nueva segura. Envía el formulario una sola vez.
7. Completa la verificación en dos pasos si se solicita. El restablecimiento ya se ha completado antes de esa comprobación. El segundo paso autoriza la sesión nueva.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Página para establecer una contraseña nueva en dosya desde un correo válido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El enlace válido más reciente abre este formulario. Complétalo antes de 30 minutos y envíalo una sola vez. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El último enlace abre el formulario, se acepta la contraseña nueva y el token no puede reutilizarse. dosya crea una sesión nueva o continúa con la verificación en dos pasos.

## Límites y detalles importantes

- Los enlaces caducados, usados o invalidados no pueden reactivarse.
- Pedir otro restablecimiento demasiado pronto no prolonga el token existente ni envía un segundo mensaje.
- Restablecer la contraseña revoca las credenciales anteriores de navegadores y móviles e inicia la invalidación de la caché. Otro entorno aislado de ejecución ya activo o una caché perimetral pueden conservar brevemente la autorización. Una vez propagada la invalidación, comprueba que se rechaza una solicitud autenticada nueva desde otro dispositivo que controles.
- Si falla la entrega del segundo paso tras el restablecimiento, inicia sesión con la contraseña nueva para comenzar otra comprobación.

## Solución de problemas

**El último mensaje sigue indicando que ha caducado.** Comprueba la hora de entrega y el reloj del dispositivo. Espera el plazo indicado y solicita un último enlace.

**El enlace indica que ya se ha usado.** Prueba a iniciar sesión con la contraseña que estableciste en ese intento. Si no funciona, solicita otro enlace.

**El formulario indica que falta el enlace o no es válido.** Abre el enlace completo desde el correo. Un producto de seguridad o una copia manual pueden haber eliminado el fragmento del token.

## Guías relacionadas

- [Restablecer la contraseña](/account/reset-password)
- [Encontrar un correo de restablecimiento que no llega](/account/signin-find-missing-reset-email)
- [Usar la verificación en dos pasos](/account/two-factor)