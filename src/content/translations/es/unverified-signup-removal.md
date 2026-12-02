---
{
  "articleId": "hc-unverified-signup-removal",
  "locale": "es",
  "revision": 1,
  "title": "Verifica tu correo en las 24 horas siguientes al registro",
  "summary": "Los registros con correo que pasan 24 horas sin verificar se borran. Descubre a quién afecta, cómo verificar a tiempo y cómo empezar de nuevo si se borra tu cuenta.",
  "category": "account",
  "articleSlug": "unverified-signup-removal",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a apps/api/src/pages/api/internal/accounts/sweep-unverified.ts (periodo de gracia de 24 horas, lotes cada hora, exclusión de OAuth), apps/api/src/pages/api/auth/signup.ts (reutilización de una fila sin verificar sin restablecer created_at), apps/api/src/lib/oauth.ts y apps/api/src/lib/mobile-oauth.ts (verifyAccountAndClearInheritedPassword), apps/api/src/lib/account/purge.ts, apps/api/src/lib/email/templates.ts y apps/help/src/content/articles/signin-complete-email-verification.md. Para esta guía no se dejó ninguna cuenta sin verificar durante 24 horas para observar un borrado real.",
  "related": [
    "hc-signin-complete-email-verification",
    "hc-create-account",
    "hc-identity-methods"
  ],
  "keywords": [
    "cuenta sin verificar",
    "plazo para verificar el correo",
    "cuenta borrada tras el registro",
    "código de verificación",
    "volver a registrarse",
    "verificación del correo"
  ],
  "sourceRevision": 1,
  "sourceHash": "dfd40654abcb0608e6304d637760186cb54a560151f1e46ee31058d3c9dd14df"
}
---
Una cuenta nueva creada con una dirección de correo y una contraseña tiene que demostrar que esa dirección es tuya. Hasta que introduzcas el código que te enviamos por correo, la cuenta no puede iniciar sesión. Si pasan 24 horas sin verificarla, la borramos.

Esto solo afecta a los registros con correo que nunca se verificaron. Las cuentas creadas con **Google**, **GitHub** o **Apple** cuentan como verificadas desde el primer momento, porque el proveedor ya ha confirmado la dirección. Una cuenta que se ha verificado una vez nunca se borra por esta regla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" alt="Cuatro paneles: registrarse, introducir el código recibido por correo, reenviarlo o cambiar la dirección y verificar en un plazo de 24 horas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica en un plazo de 24 horas. Pasado ese tiempo, los registros con correo sin verificar se borran. <a class="workflow-map-full" href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-light-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/unverified-signup-removal-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Por qué borramos los registros sin verificar

Una cuenta sin verificar no puede iniciar sesión, así que no guarda archivos y nadie puede usarla. La mayoría son direcciones mal escritas o intentos abandonados. Además, conservarlas dejaría la dirección de correo bloqueada: nadie más, ni siquiera su verdadero propietario, podría registrarla. Borrarlas al cabo de un día libera la dirección y saca de nuestros sistemas datos personales que no podemos usar.

## Pasos: verificar antes de que venza el plazo

1. Regístrate con tu dirección de correo y tu contraseña. Enviamos al momento un código de seis dígitos a esa dirección.
2. Abre el correo con el título **Your dosya.dev verification code** y comprueba el remitente y la dirección a la que se envió.
3. Introduce el código en **Verificar el correo** y selecciona **Verificar correo**. Un código vale durante 10 minutos.
4. Si el código ha caducado o no ha llegado, selecciona **Reenviar código** y usa solo el correo más reciente. Revisa también las carpetas de correo no deseado o de cuarentena.
5. Si escribiste mal la dirección, selecciona **Usar otro correo** y vuelve a registrarte con la correcta.
6. Cuando se acepta el código, dosya abre **Bienvenido** (o tu canje de código pendiente). La cuenta ya está verificada y la regla de las 24 horas deja de aplicarse.

La [guía de verificación del correo](/account/signin-complete-email-verification) explica en detalle los límites de reenvío y los bloqueos por códigos erróneos.

## Qué cuenta para las 24 horas

El plazo empieza cuando se crea la cuenta por primera vez. Volver a enviar el formulario de registro con la misma dirección no lo reinicia: reutilizamos la cuenta pendiente y enviamos un código nuevo, pero la hora de inicio original se mantiene.

Buscamos registros caducados una vez cada hora, así que el borrado puede producirse hasta una hora después del plazo, aproximadamente. Si verificas antes de que esa revisión llegue a tu cuenta, la cuenta se conserva.

Demasiados códigos erróneos pueden bloquear la verificación hasta 24 horas. Si ese bloqueo dura más que el plazo, la cuenta puede borrarse antes de que puedas volver a intentarlo. En ese caso, vuelve a registrarte cuando la dirección quede libre.

## Una vía más rápida: iniciar sesión con un proveedor

Si la dirección pertenece a una cuenta de Google, GitHub o Apple, puedes iniciar sesión con ese proveedor en lugar de esperar un código. Usar la misma dirección verifica al instante la cuenta pendiente. La contraseña que elegiste al registrarte se sustituye, así que a partir de entonces inicias sesión con el proveedor, o estableces una contraseña nueva más adelante. Consulta [los métodos de inicio de sesión](/account/identity-and-sign-in).

## Resultado esperado

Una cuenta verificada se conserva, sin plazo. Una sin verificar se borra pasadas 24 horas, junto con el espacio de trabajo vacío que creamos para ella, y su dirección de correo vuelve a quedar libre para registrarse.

## Si se borró tu cuenta

No se ha perdido nada que haya que recuperar: la cuenta no podía iniciar sesión, así que no tenía archivos. Vuelve a empezar en [crear una cuenta](/account/create-and-verify-account). Si quieres, puedes usar la misma dirección de correo: contará como una cuenta nueva. Si habías introducido un código de licencia o promocional, vuelve a introducirlo cuando hayas verificado la cuenta.

## Guías relacionadas

- [Completar la verificación del correo](/account/signin-complete-email-verification)
- [Crear una cuenta y verificar el correo](/account/create-and-verify-account)
- [Entender los métodos de inicio de sesión](/account/identity-and-sign-in)
