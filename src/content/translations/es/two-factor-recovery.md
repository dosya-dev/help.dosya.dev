---
{
  "articleId": "hc-two-factor-recovery",
  "locale": "es",
  "revision": 1,
  "title": "Recuperar el acceso si no puedes completar el segundo paso",
  "summary": "Usa un código de recuperación guardado y de un solo uso si no tienes el dispositivo de autenticación. Después, sustituye los códigos y revisa la seguridad.",
  "category": "account",
  "articleSlug": "two-factor-recovery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron la vía actual de acceso con código de recuperación de la verificación en dos pasos, el uso único y los controles de regeneración frente a la aplicación web local, la API y las pruebas automatizadas el 12/10/2026. No se introdujo ni capturó ningún código real. Se comprobó una corrección puntual el 23/10/2026 en apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts y src/pages/contact.astro. Se precisaron la propagación en caché y la conservación de credenciales vinculadas al solicitante cuando procede, se ajustaron la revocación web y el contacto sin sesión y se distinguió la ventana TOTP de tres intervalos de la tolerancia al desfase del reloj. La fecha de revisión completa y las capturas conservan su alcance original. No se actuó sobre cuentas en producción.",
  "related": [
    "hc-two-factor",
    "hc-password-reset",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "dispositivo de autenticación perdido",
    "código de recuperación",
    "recuperación de 2FA",
    "segundo paso de verificación",
    "móvil perdido"
  ],
  "sourceRevision": 2,
  "sourceHash": "4eb96e1637004ea2b0356f652d4894f78346e5e98de08911edf631e455b4d4e2"
}
---
La verificación en dos pasos con una aplicación de autenticación ofrece códigos de recuperación de un solo uso al configurarla. Usa uno si sabes la contraseña pero no puedes acceder al dispositivo de autenticación.

La verificación en dos pasos por correo no usa códigos de recuperación de la aplicación de autenticación. Recupera tu buzón o contacta con soporte privado con datos no secretos de tu cuenta.

## Antes de empezar

- Completa primero el inicio de sesión habitual con correo y contraseña.
- Busca los códigos guardados al configurar la aplicación de autenticación. Nunca los envíes a soporte ni a otra persona.
- Usa un dispositivo de confianza y una conexión privada.
- Cada código de recuperación funciona una vez.

## Pasos: iniciar sesión con un código de recuperación

1. En **Verificación en dos pasos**, selecciona **Usar un código de recuperación**.
2. Introduce un código sin usar con el formato mostrado.
3. Selecciona **Usar código de recuperación**.
4. Tras iniciar sesión, abre **Perfil → Contraseña y 2FA**.
5. Confirma cuántos códigos de recuperación quedan.
6. Si se han expuesto o quedan pocos, elige la acción de regenerar y confirma con la contraseña actual.
7. Guarda los nuevos códigos sin conexión. La regeneración invalida los anteriores.
8. Configura otra aplicación de autenticación si ya no puedes recuperar el acceso al dispositivo original.

<figure class="help-screenshot"><a href="/screenshots/account-two-factor-recovery-2026-10-12.webp"><img src="/screenshots/account-two-factor-recovery-2026-10-12.webp" alt="Verificación en dos pasos de dosya con campo de código de recuperación y botón para usarlo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Selecciona **Usar un código de recuperación**, introduce uno sin usar y continúa. No incluyas códigos reales en capturas ni mensajes a soporte. <a href="/screenshots/account-two-factor-recovery-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un código de recuperación válido y sin usar completa el segundo paso y crea la sesión. Se marca como usado y no puede autenticar otro inicio de sesión.

<figure class="help-screenshot"><a href="/screenshots/two-factor-enabled-2026-10-10.webp"><img src="/screenshots/two-factor-enabled-2026-10-10.webp" alt="Ajustes de contraseña y verificación en dos pasos de dosya con aplicación de autenticación activada y códigos restantes." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Tras recuperar el acceso, vuelve a **Contraseña y 2FA** para revisar el método y sustituir los códigos de recuperación si hace falta. <a href="/screenshots/two-factor-enabled-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites y comportamiento de seguridad

- Los códigos de recuperación sirven para la verificación en dos pasos con una aplicación de autenticación y son de un solo uso.
- Regenerarlos invalida todos los códigos sin usar del conjunto anterior.
- Restablecer la contraseña de la cuenta no elimina el segundo paso obligatorio.
- Soporte nunca debe pedir una contraseña ni códigos de autenticación o recuperación.
- Perder la aplicación de autenticación y todos los códigos puede requerir una revisión privada de recuperación de cuenta. La información pública no garantiza recuperar el acceso.

## Solución de problemas

**Se rechaza el código.** Comprueba que lo hayas copiado bien y prueba otro sin usar del mismo conjunto. Un código usado o invalidado al regenerarlos no funcionará.

**La página espera seis dígitos.** Selecciona **Usar un código de recuperación** antes de introducir el código de recuperación alfanumérico.

**La cuenta usa 2FA por correo.** No usa códigos de recuperación. Recupera el acceso al buzón y solicita otro código por correo al iniciar sesión.

**No queda material de recuperación.** Desde una sesión de confianza aún abierta, abre **Contraseña y 2FA** y regenera los códigos. Si no tienes una sesión de confianza, usa el [formulario público de contacto](https://dosya.dev/contact/) y no compartas secretos.

## Guías relacionadas

- [Activar la verificación en dos pasos](/account/two-factor)
- [Iniciar sesión y restablecer una contraseña olvidada](/account/reset-password)
- [Responder a actividad sospechosa en la cuenta](/account/suspicious-activity)