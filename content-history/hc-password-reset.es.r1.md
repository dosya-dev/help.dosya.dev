---
{
  "articleId": "hc-password-reset",
  "locale": "es",
  "revision": 1,
  "title": "Iniciar sesión y restablecer una contraseña olvidada",
  "summary": "Solicita un enlace para restablecer la contraseña, elige una nueva y completa la verificación en dos pasos si tu cuenta lo requiere.",
  "category": "account",
  "articleSlug": "reset-password",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron los flujos de inicio de sesión, solicitud y restablecimiento de contraseña y verificación en dos pasos posterior frente a la aplicación web local, la API y las pruebas de reset-password el 12/10/2026. No se probó la entrega de correo en producción.",
  "related": [
    "hc-create-account",
    "hc-two-factor-recovery",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "contraseña olvidada",
    "restablecer contraseña",
    "iniciar sesión",
    "correo de restablecimiento",
    "problema al iniciar sesión"
  ],
  "sourceRevision": 1,
  "sourceHash": "45f7af9afbb42e552beb33cdb78d1f90621eee6cb57a7d3b4abba3c0ad46a779"
}
---
Usa **Recuperar contraseña** si no puedes iniciar sesión en una cuenta con correo y contraseña. El enlace cambia la contraseña. Si la cuenta tiene verificación en dos pasos, debes completar el segundo paso antes de que se cree una sesión.

## Antes de empezar

- Usa la dirección de correo que esté vinculada ahora a la cuenta de dosya.
- Comprueba si sueles iniciar sesión con Google, GitHub o Apple. Una cuenta creada solo con un proveedor externo puede no tener contraseña hasta que la establezcas desde Perfil.
- Conserva el acceso al buzón y, si están activados, a la aplicación de autenticación o los códigos de recuperación.
- Usa un dispositivo privado y cierra el enlace de restablecimiento al acabar.

## Pasos: solicitar y completar el restablecimiento

1. Abre la página de inicio de sesión de dosya y selecciona **Recuperar contraseña**.
2. Introduce el correo de la cuenta y completa la comprobación contra abusos.
3. Selecciona **Enviar enlace de restablecimiento**.
4. Revisa la bandeja de entrada y el correo no deseado. La confirmación oculta deliberadamente si existe una cuenta con esa dirección.
5. Abre el correo de restablecimiento más reciente y sigue el enlace.
6. Introduce y confirma una contraseña nueva que cumpla los requisitos indicados.
7. Envía el formulario. Tras el cambio, los enlaces anteriores dejan de funcionar.
8. Si se solicita, introduce el código de la aplicación de autenticación, del correo o de recuperación. Restablecer la contraseña no omite la verificación en dos pasos.
9. Tras iniciar sesión, revisa las sesiones activas y revoca las que no reconozcas.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Recuperación de contraseña de dosya con campo de correo, comprobación contra abusos y botón para enviar el enlace." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Introduce el correo de la cuenta y selecciona **Enviar enlace de restablecimiento**. La respuesta es genérica para proteger la privacidad de la cuenta. <a href="/screenshots/account-password-reset-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El enlace válido más reciente abre el formulario. Una vez aceptada la contraseña nueva, si no hay verificación en dos pasos, se inicia sesión de la forma habitual; si la hay, debes completarla antes de iniciar sesión.

## Límites y comportamiento de seguridad

- Los enlaces de restablecimiento caducan y sirven solo para ese fin. Solicita otro si la página indica que no es válido o ha caducado.
- Las solicitudes repetidas pueden activar un tiempo de espera o un límite de solicitudes.
- El formulario no confirma si una dirección pertenece a una cuenta.
- Cambiar la contraseña no revoca las claves de API. Revísalas aparte si sospechas que alguien ha accedido a tu cuenta.
- Si la cuenta solo usa un proveedor externo, inicia sesión con él o establece una contraseña desde Perfil con la sesión abierta.

## Solución de problemas

**No llega ningún correo.** Comprueba la dirección, revisa el correo no deseado y espera la entrega habitual. Si lo has pedido varias veces, usa solo el último mensaje.

**El enlace ha caducado o ya se ha usado.** Vuelve a **Recuperar contraseña** y solicita otro.

**La contraseña funciona, pero no pasas la verificación en dos pasos.** Usa un código de recuperación guardado para tu aplicación de autenticación. Consulta la guía.

**La cuenta usa un proveedor externo.** Prueba el proveedor original. Si tienes una sesión abierta en otro sitio, abre **Perfil → Contraseña y 2FA** para establecer una contraseña.

**No has solicitado el restablecimiento.** No abras el enlace. En un dispositivo de confianza con sesión abierta, revisa sesiones, contraseña, verificación en dos pasos y claves de API.

## Guías relacionadas

- [Crear una cuenta y verificar el correo](/account/create-and-verify-account)
- [Recuperar el acceso sin el segundo paso de verificación](/account/two-factor-recovery)
- [Responder a actividad sospechosa en la cuenta](/account/suspicious-activity)