---
{
  "articleId": "hc-two-factor-confirm-enrollment",
  "locale": "es",
  "revision": 1,
  "title": "Confirma la activación de la verificación en dos pasos",
  "summary": "Confirma en dosya tu aplicación de autenticación con un código nuevo de seis dígitos, conoce la ventana aceptada y guarda los códigos de recuperación sin conexión.",
  "category": "account",
  "articleSlug": "two-factor-confirm-enrollment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local de código en apps/web/src/pages/profile/password.tsx, apps/api/src/pages/api/me/2fa/verify-totp.ts, apps/api/src/lib/totp.ts y apps/api/src/lib/totp-consume.ts. No se cambió la verificación en dos pasos en producción. Corrección puntual comprobada el 23/10/2026 en apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts y src/pages/contact.astro. Se precisaron la propagación de la caché y la conservación de credenciales vinculadas al solicitante cuando procede, se ajustaron las instrucciones de revocación web y contacto sin sesión y se distinguió la ventana TOTP de tres intervalos de la tolerancia al desfase del reloj. La fecha de revisión completa y las capturas mantienen su alcance original. No se actuó sobre cuentas de producción.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "confirmar activación de verificación en dos pasos",
    "Operaciones de verificación en dos pasos",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "824b8b7138fdc5ba808cecc28a294a483e13898be71d834991fe015e7258e12c"
}
---
Abrir **Activar aplicación de autenticación** crea un secreto pendiente, pero la verificación en dos pasos con una aplicación no se activa hasta aceptar un código de seis dígitos. El secreto se activa y se crean códigos de recuperación en un lote de la base de datos.

<figure class="help-screenshot"><a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp" alt="Activación: Activar aplicación de autenticación, escanear el QR, Verificar y activar y diez códigos de recuperación." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Solo se activa al aceptar un TOTP nuevo de seis dígitos y mostrar la pantalla Códigos de recuperación. <a href="/screenshots/two-factor-confirm-enrollment-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Contraseña y 2FA → Activar aplicación de autenticación**.
2. Escanea el QR o introduce el secreto mostrado en tu aplicación de autenticación. Usa el emisor **dosya.dev**, seis dígitos, SHA-1 y periodos de 30 segundos.
3. Si el código va a cambiar, espera al nuevo. Escribe los seis dígitos y elige **Verificar y activar**.
4. dosya acepta el intervalo actual de 30 segundos y uno anterior o posterior. Los tres abarcan 90 segundos, sin permitir un desfase de reloj de 90 segundos. Un valor incorrecto devuelve **Invalid code. Check your authenticator app and try again.**
5. Si no has iniciado la configuración o falta el secreto pendiente, dosya responde **No TOTP secret found. Start setup first.**
6. Tras completarse, guarda los 10 códigos de recuperación con **Copiar todo** o **Descargar** y elige **Listo**.
7. Vuelve a la fila de ajustes y verifica el distintivo **App de autenticación** y **Quedan 10 de 10 códigos**.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Página Contraseña y 2FA seleccionada, aplicación de autenticación desactivada y botón Activar aplicación de autenticación." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>La captura de ajustes muestra el método de aplicación aún desactivado y el control que inicia su configuración. <a href="/screenshots/two-factor-start-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El intervalo del código de configuración se registra como usado: ese valor no puede completar un inicio de sesión de inmediato. Cerrar el diálogo sin verificar no cambia la verificación en dos pasos.

## Resultado esperado

El secreto cifrado pendiente pasa a ser el secreto activo de la aplicación, el método pasa a TOTP y los hashes de diez códigos de recuperación de un solo uso sustituyen a los anteriores. Un aviso obligatorio registra la activación de la verificación en dos pasos con una aplicación.

## Guías relacionadas

- [Configura la verificación en dos pasos](/account/two-factor)
- [Recuperación de la verificación en dos pasos](/account/two-factor-recovery)
