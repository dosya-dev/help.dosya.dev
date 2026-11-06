---
{
  "articleId": "hc-signin-find-missing-reset-email",
  "locale": "es",
  "revision": 1,
  "title": "Encontrar el correo de restablecimiento de contraseña",
  "summary": "Comprueba la dirección, revisa el correo filtrado, respeta el tiempo de espera y solicita otro mensaje de recuperación. dosya no revela si existe una cuenta.",
  "category": "account",
  "articleSlug": "signin-find-missing-reset-email",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron la página actual de recuperación de contraseña, la respuesta genérica, el requisito de correo verificado, el tiempo de espera de 10 minutos entre reenvíos, el token de 30 minutos y la generación del correo frente al código local y las pruebas pertinentes el 14/10/2026. La captura usa una cuenta aislada.",
  "related": [
    "hc-password-reset",
    "hc-signin-replace-expired-reset-link",
    "hc-identity-methods"
  ],
  "keywords": [
    "no recibo correo para restablecer contraseña",
    "no llega enlace de restablecimiento de dosya",
    "correo de contraseña olvidada",
    "correo de recuperación de cuenta",
    "correo de restablecimiento en correo no deseado"
  ],
  "sourceRevision": 2,
  "sourceHash": "9dd365b24ed30effd7a6ed5908501222119f754ad5b9112a8823c3a11d370798"
}
---
dosya muestra siempre el mismo mensaje de éxito tras una solicitud de restablecimiento, aunque la dirección sea desconocida o no esté verificada. Así protege la privacidad de la cuenta. El mensaje solo confirma que se ha aceptado la solicitud, no que se haya enviado un correo.

## Antes de empezar

- Anota la dirección exacta que sueles usar para iniciar sesión, y comprueba cómo está escrita y cuál es el dominio.
- Comprueba si creaste la cuenta solo con Google, Apple u otro método de inicio de sesión.
- Conserva el acceso al buzón, al correo no deseado, a la cuarentena y a las reglas de reenvío.
- No compartas capturas con una URL de restablecimiento o datos de seguridad del correo.

## Pasos: encontrar o sustituir el correo

1. Abre **Recuperar contraseña**, introduce el correo exacto de la cuenta y completa la comprobación de seguridad.
2. Selecciona **Enviar enlace de restablecimiento** una vez. La página indica que el enlace llegará solo si existe una cuenta con esa dirección.
3. Espera unos minutos y busca en todo el correo el asunto **Reset your dosya.dev password** y el dominio remitente `dosya.dev`.
4. Revisa el correo no deseado, las promociones, las pestañas de prioritarios y otros, la cuarentena de tu organización y las reglas del buzón.
5. Confirma que la dirección esté verificada. dosya no envía correos de restablecimiento a direcciones de cuenta sin verificar.
6. No pulses repetidamente. dosya permite un correo por cuenta cada 10 minutos e ignora las solicitudes anteriores a ese plazo sin avisar, manteniendo el mismo mensaje que protege la privacidad.
7. Pasados 10 minutos, solicita un mensaje nuevo si no ha llegado ninguno. Abre solo el último: cada token nuevo invalida los anteriores sin usar.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Recuperación de contraseña de dosya tras abrir un correo de restablecimiento válido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un mensaje de recuperación válido abre el formulario de contraseña de dosya. Trata su URL como un secreto y usa el último mensaje. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un mensaje de restablecimiento vigente llega al buzón verificado correcto y abre **Establecer una contraseña nueva** en dosya. El enlace se mantiene privado y se usa antes de que caduque a los 30 minutos.

## Límites y detalles importantes

- Los enlaces caducan a los 30 minutos y son de un solo uso.
- La pantalla de éxito no puede confirmar si existe una cuenta con la dirección introducida.
- El proveedor de correo puede retrasar o poner en cuarentena la entrega después de que dosya acepte la solicitud.
- Soporte nunca debe pedir la URL de restablecimiento, la contraseña ni el código de verificación en dos pasos.

## Solución de problemas

**Puede que usaras otra dirección para iniciar sesión.** Revisa el gestor de contraseñas, las notificaciones anteriores de dosya y el proveedor de identidad del registro. No pruebes direcciones de otras personas.

**El mensaje está, pero el enlace ha caducado.** Espera el plazo indicado, solicita otro enlace y usa el correo más reciente.

**No llega nada con la dirección correcta y verificada tras un reintento cuidadoso.** Contacta con soporte por una vía privada. Indica la dirección, la hora aproximada y el proveedor de correo. No incluyas la contraseña del buzón ni enlaces de restablecimiento.

## Guías relacionadas

- [Restablecer la contraseña](/account/reset-password)
- [Sustituir un enlace de restablecimiento caducado](/account/signin-replace-expired-reset-link)
- [Entender los métodos de inicio de sesión](/account/identity-and-sign-in)