---
{
  "articleId": "hc-signin-complete-email-verification",
  "locale": "es",
  "revision": 2,
  "title": "Verificar el correo antes de iniciar sesión",
  "summary": "Verifica el correo de dosya con el último código de seis dígitos, consulta su caducidad y límite de intentos y recupera el acceso de forma segura si falla la entrega.",
  "category": "account",
  "articleSlug": "signin-complete-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Verificado localmente en el código de apps/web/src/pages/verify.tsx, apps/api/src/pages/api/auth/verify.ts, apps/api/src/pages/api/auth/resend-verification.ts y apps/api/src/lib/verification-lockout.ts. No se intentó iniciar sesión en producción.",
  "related": [
    "hc-password-reset",
    "hc-identity-methods"
  ],
  "keywords": [
    "completar verificación de correo al iniciar sesión",
    "recuperar el acceso a la cuenta",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "9961d4b9a7a704e72d32886b7fa3365ad6212a1029f6f7e4debb0d9b18e73c47"
}
---
Si la cuenta no está verificada, el inicio de sesión con contraseña devuelve **Please verify your email before signing in.** La página de verificación acepta el código de seis dígitos enviado a la dirección pendiente de verificar. Cada código caduca a los 10 minutos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" alt="Mapa de verificación en cuatro pasos: verificar el correo, código de seis dígitos, reenvío tras 30 segundos y destino tras iniciar sesión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La imagen muestra la comprobación de la dirección, el último código de seis dígitos, el tiempo de espera entre reenvíos y el destino: la bienvenida o el canje pendiente. <a class="workflow-map-full" href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/signin-complete-email-verification-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Verificar el correo** desde el registro o el enlace de verificación y confirma la dirección mostrada.
2. Introduce exactamente seis dígitos y selecciona **Verificar correo**. Si escribes otra cosa, la página no lo envía y muestra **Introduce el código de 6 dígitos de tu correo.**
3. Usa solo el mensaje más reciente. **Reenviar código** invalida todos los códigos anteriores sin usar, crea otro que dura 10 minutos y muestra **Se ha enviado un código nuevo a tu correo.**
4. Espera al menos 30 segundos entre reenvíos. Si lo pides antes, aparece **Please wait Ns before requesting another code.** Se permiten 5 reenvíos por dirección IP y hora.
5. Cada código admite 5 intentos de verificación. Si ha caducado o no hay verificación pendiente, se muestra **This code has expired. Request a new one.** o **No active verification code. Request a new one.**
6. Los intentos fallidos se acumulan entre códigos y bloquean toda la cuenta: 10 fallos, 15 minutos; 20, 1 hora; 30 o más, 24 horas.
7. Si no llega el correo, revisa el correo no deseado y la cuarentena. Después, usa **Contactar con soporte** o **Usar otro correo**.

<figure class="help-screenshot"><a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Verificación del correo con campo de seis dígitos, botón de verificación y enlaces para reenviar, contactar con soporte o cambiar el correo." width="448" height="468" loading="lazy" decoding="async" /></a><figcaption>El formulario muestra la dirección de destino y sitúa los enlaces de recuperación debajo de los controles del código, la verificación y el reenvío. <a href="/screenshots/account-email-verification-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El límite de solicitudes de verificación es de 20 por IP cada 15 minutos. El código correcto se consume y no puede reutilizarse.

## Resultado esperado

dosya marca el correo como verificado, levanta el bloqueo por fallos de verificación, crea una sesión de navegador de 30 días y elimina la cookie del correo pendiente. La API de verificación devuelve `/welcome`, pero la web comprueba primero la ruta guardada para después de la autenticación: si hay un canje pendiente, continúa en `/redeem`; si no, abre **Bienvenido**. El inicio de sesión posterior con contraseña ya no devuelve el error de correo sin verificar.

Completa la verificación en las 24 horas siguientes al registro. Los registros con correo que siguen sin verificar más tiempo se borran, como explica [la regla de verificación de 24 horas](/account/unverified-signup-removal).

## Guías relacionadas

- [Restablecer la contraseña](/account/reset-password)
- [Entender los métodos de inicio de sesión](/account/identity-and-sign-in)