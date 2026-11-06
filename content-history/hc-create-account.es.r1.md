---
{
  "articleId": "hc-create-account",
  "locale": "es",
  "revision": 1,
  "title": "Crear una cuenta y verificar el correo",
  "summary": "Crea una cuenta de dosya con un proveedor de identidad o correo y contraseña, introduce el código de verificación de seis dígitos y recupera el acceso si no llega el mensaje.",
  "category": "account",
  "articleSlug": "create-and-verify-account",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se comprobaron las pantallas actuales de registro y verificación del correo en inglés el 12/10/2026 con una cuenta de prueba aislada. La captura confirmó las opciones de Google, GitHub y Apple, los controles de nombre, correo, contraseña y condiciones, el campo de código de seis dígitos y las vías de reenvío, soporte, cambio de correo e inicio de sesión. Las pruebas de la API actual cubren la validación del registro, cuentas duplicadas, persistencia del consentimiento, verificación correcta, códigos no válidos o caducados, límites de intentos y tiempos de espera entre reenvíos. No se probaron la entrega de correo en producción ni las pantallas de consentimiento OAuth de terceros.",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-upload-files"
  ],
  "keywords": [
    "crear cuenta",
    "registrarse",
    "verificar correo",
    "código de verificación",
    "reenviar código",
    "registro",
    "cuenta nueva"
  ],
  "sourceRevision": 1,
  "sourceHash": "a24028bc1ce09f2c9f40a291bfac092856a0d2c6c2b412294d0c486f49eca1f1"
}
---
Crea una cuenta de dosya en [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up). Puedes continuar con Google, GitHub o Apple, o registrarte con correo y contraseña. El registro con correo y contraseña requiere un código de seis dígitos antes de poder usar la cuenta.

El formulario de registro no pide datos de tarjeta. Tu primer espacio de trabajo personal se crea automáticamente al registrarte. Si la verificación se completa, se abre el proceso de bienvenida sin que tengas que crear antes un espacio de trabajo.

## Antes de empezar

- Usa una dirección de correo a la que puedas acceder ahora. Comprueba que esté bien escrita antes de crear la cuenta. La pantalla de verificación muestra la dirección a la que se envía el código.
- Si eliges correo y contraseña, usa al menos 8 caracteres. Una contraseña larga y única es más fácil de recordar y más segura que reutilizar la de otro servicio.
- Mantén abierta la pestaña de registro mientras revisas el correo. Puedes volver a la pantalla de verificación sin crear otra cuenta.
- Si te han invitado a un espacio de trabajo y la aplicación no te lleva allí automáticamente, abre la invitación original después de iniciar sesión.

## Pasos: crear la cuenta

1. Abre el [registro de dosya](https://app.dosya.dev/sign-up).
2. Elige un método de registro:
   - Selecciona **Continuar con Google**, **Continuar con GitHub** o **Continuar con Apple** y completa el proceso de consentimiento del proveedor.
   - Para usar correo y contraseña, introduce tu **Nombre**, **Correo** y **Contraseña**.
3. Revisa las Condiciones del servicio y la Política de privacidad enlazadas. Si te registras con correo y contraseña, marca la casilla de aceptación.
4. Selecciona **Crear cuenta**. Si el formulario indica una contraseña débil, una dirección no válida o una cuenta existente, corrige ese dato antes de volver a intentarlo.

<figure class="help-screenshot">
  <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Registro de dosya con opciones de Google, GitHub y Apple y campos de nombre, correo y contraseña rellenados y condiciones aceptadas." width="448" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Elige un proveedor de identidad o completa el formulario de correo. El nombre y la dirección de ejemplo pertenecen a un entorno de prueba aislado para la ayuda. <a href="/screenshots/account-sign-up-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Los botones de los proveedores permiten crear una cuenta sin usar el formulario de correo. Sigue sus indicaciones y comprueba que vuelves a `app.dosya.dev` antes de introducir datos de dosya. Si querías usar una cuenta existente, selecciona **Iniciar sesión** al final en vez de crear otra.

## Verificar una cuenta con correo y contraseña

1. Abre el mensaje de verificación de dosya más reciente en el buzón de la dirección que aparece en pantalla. Si no está en la bandeja principal, revisa el correo no deseado, las promociones y las reglas del buzón.
2. Introduce el código completo de seis dígitos. El campo solo acepta dígitos y admite un máximo de seis caracteres.
3. Selecciona **Verificar correo**. Un código válido y vigente inicia la sesión y abre el proceso de bienvenida.
4. Completa u omite la visita de bienvenida. Tu espacio de trabajo personal, creado automáticamente, está listo para la primera subida.

<figure class="help-screenshot">
  <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Verificación del correo de dosya con campo de seis dígitos, botón de verificación y enlaces de recuperación." width="448" height="468" loading="lazy" decoding="async" /></a>
  <figcaption>Usa el código enviado a la dirección que aparece encima del campo. <strong>Reenviar código</strong> solicita otro mensaje. <strong>Usar otro correo</strong> vuelve al registro. <a href="/screenshots/account-email-verification-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

Tras solicitar un reenvío, usa el código más reciente. Los códigos de verificación caducan y tienen un límite de intentos. Si se rechaza un código, no sigas probando al azar. Espera al último mensaje y copia sus seis dígitos con cuidado.

## Resultado esperado

El correo de la cuenta queda verificado, se inicia la sesión en el navegador y el proceso de bienvenida da paso al espacio de trabajo personal creado automáticamente. Al completar u omitir la bienvenida, se abre el panel inicial del espacio de trabajo.

## Si no llega el correo de verificación

Haz estas comprobaciones en orden:

1. Confirma la dirección de la pantalla de verificación. Si hay una errata, el mensaje se ha enviado a otra dirección. Elige **Usar otro correo** y regístrate con la correcta.
2. Busca `dosya` en el buzón y revisa el correo no deseado, las promociones, la cuarentena y las reglas de remitentes bloqueados.
3. Espera unos minutos a que el proveedor de correo procese el primer mensaje. Pulsar repetidamente no acelera la entrega.
4. Selecciona **Reenviar código** una vez. La aplicación puede rechazar temporalmente otro reenvío si acabas de solicitar uno. Espera el tiempo indicado en pantalla.
5. Si no llega ninguno de los mensajes, selecciona **Contactar con soporte** en la pantalla de verificación. Incluye la dirección, la hora aproximada de la solicitud y el texto del error. No envíes tu contraseña ni un código de verificación.

## Límites y comprobaciones de seguridad

Los códigos de verificación caducan, admiten un número limitado de intentos y solo pueden reenviarse tras un breve tiempo de espera. Por eso, un correo anterior puede contener un código que ya no funcione. Usa el mensaje más reciente y espera el tiempo que indique la aplicación antes de reintentarlo.

También puede limitarse la creación de cuentas cuando llegan muchas solicitudes desde una misma dirección. Espera el plazo indicado en vez de cambiar los datos o enviar el formulario repetidamente.

## Solución de problemas

**El formulario indica que ya existe una cuenta.** Abre [Iniciar sesión](https://app.dosya.dev/login) con esa dirección. Si no recuerdas la contraseña, restablécela. Crear otra cuenta cambiando letras o alias puede separar los archivos y la pertenencia a espacios de trabajo.

**El código no es válido.** Comprueba que los seis dígitos procedan del mensaje de dosya más reciente. Si el código anterior ha caducado, solicita otro. Cada código está vinculado a la dirección de la cuenta y no puede verificar otro registro.

**Demasiados intentos.** Deja de probar códigos y espera el plazo indicado. Solicita otro cuando la pantalla lo permita. Este límite protege la cuenta frente a intentos repetidos de adivinar el código.

**La pantalla de verificación muestra otra dirección.** Elige **Usar otro correo**. No verifiques una dirección que no controles.

**La página no puede conectar con el servidor.** Consulta el [estado de dosya](https://status.dosya.dev/), revisa tu conexión y reinténtalo. Una extensión de privacidad, un filtro de empresa o una comprobación del navegador bloqueada también pueden impedir que se complete la solicitud de autenticación.

**Un botón de proveedor de identidad devuelve un error.** Confirma que has elegido la cuenta de Google, GitHub o Apple correcta y que el proveedor te ha devuelto a `app.dosya.dev`. Si antes usabas correo y contraseña con esa dirección, prueba ese método original.

## Preguntas frecuentes

### ¿Necesito una tarjeta para crear una cuenta?

El registro no incluye ningún campo de tarjeta. La elección del plan y los cambios de facturación se gestionan aparte después de crear la cuenta.

### ¿Puedo cambiar el correo antes de verificarlo?

Usa **Usar otro correo** en la pantalla de verificación y completa el registro con la dirección correcta.

### ¿Por qué la verificación abre la bienvenida en vez de crear un espacio de trabajo?

Las cuentas nuevas reciben automáticamente un espacio de trabajo personal. La bienvenida presenta la primera subida y otras tareas habituales.

### ¿Debo compartir mi código de verificación con soporte?

No. Soporte no necesita tu contraseña ni el código de verificación de seis dígitos. Comparte solo la dirección, la hora y el error visible por una vía de soporte privada.

## Guías relacionadas

- [Activar la verificación en dos pasos](/account/two-factor)
- [Revisar las sesiones activas](/account/sessions)
- [Subir archivos y carpetas](/uploading/files-and-folders)

